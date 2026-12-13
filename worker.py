import asyncio

import mistralai.workflows as workflows

from workflow_web import StudioWebDeliveryWorkflow


async def main() -> None:
    await workflows.run_worker([StudioWebDeliveryWorkflow])


if __name__ == "__main__":
    asyncio.run(main())
