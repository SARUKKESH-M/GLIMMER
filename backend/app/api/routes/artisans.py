from typing import Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.artisan_service import ArtisanService
from app.schemas.user import ArtisanProfileResponse

router = APIRouter(prefix="/artisans", tags=["Master Artisan Guilds"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="List Master Artisans",
    description="Retrieves a list of verified Master Artisan profiles across Tamil Nadu heritage clusters.",
)
async def list_artisans(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    artisan_service = ArtisanService(db)
    artisans = artisan_service.list_artisans(skip=skip, limit=limit)
    return {
        "status": "success",
        "message": "Master Artisans retrieved successfully",
        "data": [ArtisanProfileResponse.model_validate(a) for a in artisans],
    }

@router.get(
    "/{artisan_id}",
    status_code=status.HTTP_200_OK,
    summary="Get Master Artisan Profile Details",
    description="Retrieves detailed biography, heritage generation, awards, and gallery for a Master Artisan.",
)
async def get_artisan_details(artisan_id: int, db: Session = Depends(get_db)):
    artisan_service = ArtisanService(db)
    artisan = artisan_service.get_artisan_details(artisan_id)
    return {
        "status": "success",
        "message": "Artisan profile details retrieved successfully",
        "data": ArtisanProfileResponse.model_validate(artisan),
    }
