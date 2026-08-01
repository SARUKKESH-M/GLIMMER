from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.story_service import StoryService
from app.schemas.story import DocumentaryStoryResponse, StoryChapterResponse

router = APIRouter(prefix="/stories", tags=["Documentary Storytelling"])

@router.get(
    "/product/{product_id}",
    status_code=status.HTTP_200_OK,
    summary="Get Flagship Documentary Story for Product",
    description="Retrieves the full 7-chapter documentary story attached to a specific masterwork product.",
)
async def get_story_by_product_id(product_id: int, db: Session = Depends(get_db)):
    story_service = StoryService(db)
    story = story_service.get_story_by_product_id(product_id)
    return {
        "status": "success",
        "message": "Documentary story retrieved successfully",
        "data": DocumentaryStoryResponse.model_validate(story),
    }

@router.get(
    "/{story_id}",
    status_code=status.HTTP_200_OK,
    summary="Get Documentary Story by ID",
    description="Retrieves a documentary story by its unique story ID.",
)
async def get_story_by_id(story_id: int, db: Session = Depends(get_db)):
    story_service = StoryService(db)
    story = story_service.get_story_by_id(story_id)
    return {
        "status": "success",
        "message": "Documentary story retrieved successfully",
        "data": DocumentaryStoryResponse.model_validate(story),
    }

@router.get(
    "/{story_id}/chapters",
    status_code=status.HTTP_200_OK,
    summary="Get Chapters for a Story",
    description="Retrieves the ordered narrative chapters and associated media for a documentary story.",
)
async def get_story_chapters(story_id: int, db: Session = Depends(get_db)):
    story_service = StoryService(db)
    chapters = story_service.get_story_chapters(story_id)
    return {
        "status": "success",
        "message": "Story chapters retrieved successfully",
        "data": [StoryChapterResponse.model_validate(c) for c in chapters],
    }
