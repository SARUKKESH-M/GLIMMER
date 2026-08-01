from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.user_repository import UserRepository
from app.models.user import ArtisanProfile

class ArtisanService:
    def __init__(self, db: Session):
        self.user_repo = UserRepository(db)

    def list_artisans(self, skip: int = 0, limit: int = 100) -> List[ArtisanProfile]:
        return self.user_repo.get_artisans(skip=skip, limit=limit)

    def get_artisan_details(self, artisan_id: int) -> ArtisanProfile:
        artisan = self.user_repo.get_artisan_by_id(artisan_id)
        if not artisan:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Master Artisan not found.")
        return artisan
