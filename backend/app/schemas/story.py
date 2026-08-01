from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

class ChapterMediaResponse(BaseModel):
    id: int
    media_url: str
    media_type: str
    caption: Optional[str] = None
    display_order: int

    class Config:
        from_attributes = True

class StoryChapterResponse(BaseModel):
    id: int
    title: str
    order_number: int
    narrative: str
    estimated_reading_time: Optional[str] = None
    media: List[ChapterMediaResponse] = []

    class Config:
        from_attributes = True

class DocumentaryStoryResponse(BaseModel):
    id: int
    product_id: int
    title: str
    introduction: str
    origin: str
    historical_summary: str
    created_at: datetime
    chapters: List[StoryChapterResponse] = []

    class Config:
        from_attributes = True

class HeritageTimelineResponse(BaseModel):
    id: int
    year: str
    title: str
    short_story: str
    background: Optional[str] = None
    cultural_importance: Optional[str] = None
    royal_patronage: Optional[str] = None
    image_url: Optional[str] = None
    display_order: int

    class Config:
        from_attributes = True
