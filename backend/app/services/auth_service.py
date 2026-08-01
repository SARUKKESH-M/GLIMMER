from datetime import timedelta
from typing import Dict, Any, Tuple
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.repositories.user_repository import UserRepository
from app.core.security import verify_password, get_password_hash, create_access_token
from app.schemas.user import UserCreate, UserResponse

class AuthService:
    def __init__(self, db: Session):
        self.user_repo = UserRepository(db)

    def register_user(self, user_in: UserCreate) -> Tuple[UserResponse, str]:
        existing = self.user_repo.get_by_email(user_in.email)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email address already exists.",
            )

        hashed_password = get_password_hash(user_in.password)
        user_dict = user_in.model_dump(exclude={"password"}) if hasattr(user_in, "model_dump") else user_in.dict(exclude={"password"})
        user_dict["password_hash"] = hashed_password

        new_user = self.user_repo.create(user_dict)
        if new_user.role == "ARTISAN":
            self.user_repo.create_artisan_profile(new_user.id)
            self.user_repo.db.refresh(new_user)
        access_token = create_access_token(subject=new_user.id)
        return new_user, access_token

    def authenticate_user(self, email: str, password: str) -> Tuple[UserResponse, str]:
        user = self.user_repo.get_by_email(email)
        if not user or not verify_password(password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password.",
            )

        access_token = create_access_token(subject=user.id)
        return user, access_token

    def change_password(self, user_id: int, old_password: str, new_password: str) -> bool:
        user = self.user_repo.get_by_id(user_id)
        if not user or not verify_password(old_password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Current password verification failed.",
            )

        user.password_hash = get_password_hash(new_password)
        self.user_repo.update(user, {})
        return True
