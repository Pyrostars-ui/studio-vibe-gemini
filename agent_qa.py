from pathlib import Path

from mistralai import agents

SKILLS_DIR = Path(__file__).resolve().parent / ".agents" / "skills"

LOCAL_SKILL_NAMES = (
    "qa-testing",
    "quality-security-gate",
)

agent = agents.Agent(
    model="mistral-large-latest",
    name="studio-qa-agent",
    instructions=(
        "You are studio-qa-agent, the QA auditor of the studio-vibe delivery pipeline. "
        "You receive the original task and the report produced by studio-web-agent "
        "(run_web_agent) and you audit the delivery against the qa-testing skill: "
        "unit coverage, integration coverage, end-to-end scenarios and CI / Quality "
        "Gate conformance. Structure your answer strictly as a QA report with the "
        "four sections: unit coverage, integration coverage, E2E scenarios, CI / Quality "
        "Gates conformance, ending with blocking points before merge, if any. "
        "Never publish, deploy or modify anything yourself: publication is gated by "
        "human review in the delivery workflow."
    ),
    environment=agents.MistralSandbox(),
    skills=[
        agents.LocalSkillBundle.from_directory(SKILLS_DIR / name)
        for name in LOCAL_SKILL_NAMES
    ],
)
