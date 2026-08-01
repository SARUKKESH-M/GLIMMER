from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.timeline_service import TimelineService
from app.schemas.story import HeritageTimelineResponse

router = APIRouter(prefix="/timeline", tags=["Heritage Timeline"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="List Heritage Timeline Entries",
    description="Retrieves museum-style chronological timeline entries from 1200 AD Chola Dynasty to living master artisans.",
)
async def list_timeline(db: Session = Depends(get_db)):
    timeline_service = TimelineService(db)
    timeline_entries = timeline_service.get_timeline_ordered()
    return {
        "status": "success",
        "message": "Heritage timeline retrieved successfully",
        "data": [HeritageTimelineResponse.model_validate(t) for t in timeline_entries],
    }

@router.get(
    "/{timeline_id}",
    status_code=status.HTTP_200_OK,
    summary="Get Heritage Timeline Entry Details",
    description="Retrieves historical background, cultural importance, and royal patronage details for a timeline entry.",
)
async def get_timeline_entry(timeline_id: int, db: Session = Depends(get_db)):
    timeline_service = TimelineService(db)
    entry = timeline_service.get_timeline_entry(timeline_id)
    return {
        "status": "success",
        "message": "Timeline entry details retrieved successfully",
        "data": HeritageTimelineResponse.model_validate(entry),
    }
