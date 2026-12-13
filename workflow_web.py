import asyncio
from datetime import timedelta

from pydantic import BaseModel

import mistralai.workflows as workflows
from mistralai.workflows import workflow


class DeliveryRequest(BaseModel):
    task: str
    context: str = ""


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


@workflows.activity(start_to_close_timeout=timedelta(minutes=10))
async def publish_delivery(report: dict, decision: ReviewDecision) -> dict:
    return {
        "status": "published",
        "summary": report.get("summary", ""),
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
        try:
            await workflow.wait_condition(
                lambda: self.decision is not None,
                timeout=timedelta(hours=24),
            )
        except asyncio.TimeoutError:
            return {"status": "review_timeout", "report": report}
        decision = self.decision
        if decision is None or not decision.approved:
            return {
                "status": "rejected",
                "report": report,
                "notes": decision.notes if decision is not None else "",
            }
        return await publish_delivery(report, decision)
