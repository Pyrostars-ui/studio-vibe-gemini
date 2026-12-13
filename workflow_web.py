from datetime import timedelta

from mistralai import workflows
from mistralai.workflows import workflow
from playwright.async_api import Error as PlaywrightError
from pydantic import BaseModel


class DeliveryRequest(BaseModel):
    task: str
    context: str = ""
    e2e_url: str = ""


class ReviewDecision(BaseModel):
    approved: bool
    reviewer: str = ""
    notes: str = ""


@workflows.activity(start_to_close_timeout=timedelta(minutes=30))
async def run_web_agent(request: DeliveryRequest) -> dict:
    from mistralai import agents

    from agent_web import agent

    state = await agent.run(request.task)
    if isinstance(state, agents.Completed):
        return {"status": "completed", "summary": state.text}
    return {"status": type(state).__name__, "summary": state.text}


@workflows.activity(start_to_close_timeout=timedelta(minutes=30))
async def run_qa_agent(request: DeliveryRequest, report: dict) -> dict:
    from mistralai import agents

    from agent_qa import agent

    prompt = (
        "Audit QA de la livraison suivante.\n"
        f"Tâche: {request.task}\n"
        f"Contexte: {request.context}\n"
        f"Rapport de run_web_agent: {report.get('summary', '')}\n"
        "Structure ta réponse en rapport QA à quatre sections : couverture unitaire, "
        "couverture d'intégration, scénarios E2E, conformité CI / Quality Gates."
    )
    state = await agent.run(prompt)
    if isinstance(state, agents.Completed):
        return {"status": "completed", "qa_report": state.text}
    return {"status": type(state).__name__, "qa_report": state.text}


@workflows.activity(start_to_close_timeout=timedelta(minutes=10))
async def run_e2e_check(target_url: str) -> dict:
    if not target_url:
        return {"status": "skipped", "e2e_report": "aucune URL cible fournie"}
    try:
        from playwright.async_api import async_playwright

        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            try:
                page = await browser.new_page()
                console_errors: list[str] = []
                page.on(
                    "console",
                    lambda msg: console_errors.append(msg.text)
                    if msg.type == "error"
                    else None,
                )
                response = await page.goto(
                    target_url, wait_until="domcontentloaded", timeout=30000
                )
                title = await page.title()
            finally:
                await browser.close()
        status_code = response.status if response is not None else None
        if (status_code is not None and status_code >= 400) or console_errors:
            return {
                "status": "failed",
                "e2e_report": f"HTTP {status_code}, {len(console_errors)} erreur(s) console",
            }
        return {"status": "passed", "e2e_report": f"HTTP {status_code}, titre: {title}"}
    except (PlaywrightError, TimeoutError, ValueError) as exc:
        return {
            "status": "error",
            "e2e_report": f"échec du contrôle E2E Playwright ({type(exc).__name__})",
        }


@workflows.activity(start_to_close_timeout=timedelta(minutes=10))
async def publish_delivery(report: dict, qa_report: dict, e2e_report: dict, decision: ReviewDecision) -> dict:
    return {
        "status": "published",
        "summary": report.get("summary", ""),
        "qa_report": qa_report.get("qa_report", ""),
        "e2e_report": e2e_report.get("e2e_report", ""),
        "reviewer": decision.reviewer,
        "notes": decision.notes,
    }


@workflows.workflow.define(
    name="studio-web-delivery-workflow",
    execution_timeout=timedelta(days=7),
)
class StudioWebDeliveryWorkflow:
    def __init__(self) -> None:
        self.decision: ReviewDecision | None = None

    @workflows.workflow.signal(name="review_decision")
    async def on_review_decision(self, decision: ReviewDecision) -> None:
        self.decision = decision

    @workflows.workflow.query(name="get_review_status")
    def get_review_status(self) -> str:
        if self.decision is None:
            return "pending"
        return "approved" if self.decision.approved else "rejected"

    @workflows.workflow.entrypoint
    async def run(self, request: DeliveryRequest) -> dict:
        report = await run_web_agent(request)
        qa_report = await run_qa_agent(request, report)
        e2e_report = await run_e2e_check(request.e2e_url)
        try:
            await workflow.wait_condition(
                lambda: self.decision is not None,
                timeout=timedelta(hours=24),
            )
        except TimeoutError:
            return {"status": "review_timeout", "report": report, "qa_report": qa_report, "e2e_report": e2e_report}
        decision = self.decision
        if decision is None or not decision.approved:
            return {
                "status": "rejected",
                "report": report,
                "qa_report": qa_report,
                "e2e_report": e2e_report,
                "notes": decision.notes if decision is not None else "",
            }
        return await publish_delivery(report, qa_report, e2e_report, decision)
