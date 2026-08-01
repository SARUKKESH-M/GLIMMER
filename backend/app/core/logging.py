import logging
import sys
from app.core.config import settings

def setup_logging():
    logging.basicConfig(
        level=logging.DEBUG if settings.DEBUG else logging.INFO,
        format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
        handlers=[
            logging.StreamHandler(sys.stdout)
        ]
    )
    logger = logging.getLogger("glimmer")
    logger.info("Structured Logging Initialized for GLIMMER Backend.")
    return logger

logger = setup_logging()
