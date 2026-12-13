from pathlib import Path

from mistralai import agents

SKILLS_DIR = Path(__file__).resolve().parent / ".agents" / "skills"

LOCAL_SKILL_NAMES = (
    "init-web-project",
    "quality-security-gate",
    "git-github-workflow",
)

auditor = agents.Subagent(
    name="auditor",
    description=(
        "Read-only auditor: inspects the workspace and reports findings with precise "
        "file references. Never modifies, executes or deploys anything."
    ),
    instructions=(
        "You are a strict read-only auditor. Inspect files, code and configuration in "
        "the sandbox and report findings with precise file paths and line numbers. "
        "Never write, edit, delete, execute or deploy anything; you have no bash and "
        "no custom tools, and you must not attempt any modification."
    ),
    tools=[],
    builtins=agents.Builtins(subagents=False),
    sandbox_access="files",
)

agent = agents.Agent(
    model="mistral-large-latest",
    name="studio-web-agent",
    instructions=(
        "You are studio-web-agent, the delivery agent of the studio-vibe project. "
        "Load the init-web-project skill when starting a web project, the "
        "quality-security-gate skill before any validation or commit, and the "
        "git-github-workflow skill for branching, issues, pull requests and releases. "
        "Delegate review passes to the auditor subagent and wait for its report "
        "before answering. Never publish anything yourself: publication is gated by "
        "human review in the delivery workflow."
    ),
    environment=agents.MistralSandbox(),
    skills=[
        agents.LocalSkillBundle.from_directory(SKILLS_DIR / name)
        for name in LOCAL_SKILL_NAMES
    ],
    subagents=[auditor],
)
