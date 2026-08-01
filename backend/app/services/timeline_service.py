from typing import List
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.timeline_repository import TimelineRepository
from app.models.story import HeritageTimeline

class TimelineService:
    def __init__(self, db: Session):
        self.timeline_repo = TimelineRepository(db)

    def get_timeline_ordered(self) -> List[HeritageTimeline]:
        return self.timeline_repo.get_ordered()

    def get_timeline_entry(self, timeline_id: int) -> HeritageTimeline:
        entry = self.timeline_repo.get_by_id(timeline_id)
        if not entry:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Heritage timeline entry not found.")
        return entry
