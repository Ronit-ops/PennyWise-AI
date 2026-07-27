import logging
import time

from fastapi import Request

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

logger = logging.getLogger("pennywise")


async def log_requests(request: Request, call_next):
    start_time = time.time()

    logger.info(
        f"{request.method} {request.url.path} started"
    )

    response = await call_next(request)

    process_time = time.time() - start_time

    response.headers["X-Process-Time"] = f"{process_time:.4f}s"

    logger.info(
        f"{request.method} {request.url.path} completed "
        f"Status={response.status_code} "
        f"Time={process_time:.4f}s"
    )

    return response