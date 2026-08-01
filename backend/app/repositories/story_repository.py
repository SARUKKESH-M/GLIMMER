from typing import Optional, List
from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.story import DocumentaryStory, StoryChapter

class StoryRepository(BaseRepository[DocumentaryStory]):
    def __init__(self, db: Session):
        super().__init__(DocumentaryStory, db)

    def get_by_product_id(self, product_id: int) -> Optional[DocumentaryStory]:
        return self.db.query(DocumentaryStory).filter(DocumentaryStory.product_id == product_id).first()

    def get_chapters(self, story_id: int) -> List[StoryChapter]:
        return (
            self.db.query(StoryChapter)
            .filter(StoryChapter.story_id == story_id)
            .order_by(StoryChapter.order_number.asc())
            .all()
        )
