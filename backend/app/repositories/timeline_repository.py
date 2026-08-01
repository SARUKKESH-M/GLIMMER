from typing import List, Optional
from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.story import HeritageTimeline

class TimelineRepository(BaseRepository[HeritageTimeline]):
    def __init__(self, db: Session):
        super().__init__(HeritageTimeline, db)

    def get_ordered(self) -> List[HeritageTimeline]:
        return self.db.query(HeritageTimeline).order_by(HeritageTimeline.display_order.asc()).all()
