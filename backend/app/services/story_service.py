from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.story_repository import StoryRepository
from app.models.story import DocumentaryStory, StoryChapter

class StoryService:
    def __init__(self, db: Session):
        self.story_repo = StoryRepository(db)

    def get_story_by_product_id(self, product_id: int) -> DocumentaryStory:
        story = self.story_repo.get_by_product_id(product_id)
        if not story:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Documentary story for this masterwork product not found.",
            )
        return story

    def get_story_by_id(self, story_id: int) -> DocumentaryStory:
        story = self.story_repo.get_by_id(story_id)
        if not story:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Documentary story not found.")
        return story

    def get_story_chapters(self, story_id: int) -> List[StoryChapter]:
        return self.story_repo.get_chapters(story_id)
