"""Request parameters shared by the routes. FastAPI answers 422 before any job is created."""

from typing import Annotated, Optional

from fastapi import Path, Query

from src.backup.layout import SPACE_KEY_PATTERN
from src.config import MIN_DUPLICATE_THRESHOLD

PageId = Annotated[
    str, Path(pattern=r"^[0-9]{1,20}$", description="Numeric ID of the Confluence page")
]
SpaceKey = Annotated[
    str, Path(pattern=SPACE_KEY_PATTERN, description="Key of the Confluence space")
]
Threshold = Annotated[
    Optional[float],
    Query(
        ge=MIN_DUPLICATE_THRESHOLD,
        le=1,
        allow_inf_nan=False,
        description="Cosine similarity from which two pages are duplicates",
    ),
]
