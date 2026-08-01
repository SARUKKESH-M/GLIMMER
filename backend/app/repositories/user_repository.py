from typing import Optional, List
from sqlalchemy.orm import Session
from app.repositories.base import BaseRepository
from app.models.user import User, ArtisanProfile, ArtisanGallery

class UserRepository(BaseRepository[User]):
    def __init__(self, db: Session):
        super().__init__(User, db)

    def get_by_email(self, email: str) -> Optional[User]:
        return self.db.query(User).filter(User.email == email).first()

    def get_artisans(self, skip: int = 0, limit: int = 100) -> List[ArtisanProfile]:
        return self.db.query(ArtisanProfile).offset(skip).limit(limit).all()

    def get_artisan_by_id(self, artisan_id: int) -> Optional[ArtisanProfile]:
        return self.db.query(ArtisanProfile).filter(ArtisanProfile.id == artisan_id).first()

    def get_artisan_by_user_id(self, user_id: int) -> Optional[ArtisanProfile]:
        return self.db.query(ArtisanProfile).filter(ArtisanProfile.user_id == user_id).first()

    def create_artisan_profile(self, user_id: int) -> ArtisanProfile:
        profile = ArtisanProfile(user_id=user_id)
        self.db.add(profile)
        self.db.commit()
        self.db.refresh(profile)
        return profile
