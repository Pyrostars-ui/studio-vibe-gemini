import os

# Studio peut exposer la clé sous un nom de variable en minuscules ; le SDK lit
# MISTRAL_API_KEY dans l'environnement au moment de l'exécution de l'activité.
if not os.environ.get("MISTRAL_API_KEY"):
    _fallback_api_key = os.environ.get("mistral_api_key")
    if _fallback_api_key:
        os.environ["MISTRAL_API_KEY"] = _fallback_api_key

import asyncio

import mistralai.workflows as workflows

from workflow_web import StudioWebDeliveryWorkflow


async def main() -> None:
    await workflows.run_worker([StudioWebDeliveryWorkflow])


if __name__ == "__main__":
    asyncio.run(main())
