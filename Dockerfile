FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_PROJECT_ENVIRONMENT=/app/.venv

WORKDIR /app

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev
RUN .venv/bin/python -m playwright install --with-deps chromium

COPY agent_web.py agent_qa.py workflow_web.py worker.py ./
COPY .agents/skills/ .agents/skills/

CMD [".venv/bin/python", "worker.py"]
