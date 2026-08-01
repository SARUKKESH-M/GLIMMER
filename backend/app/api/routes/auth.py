from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.database.session import get_db
from app.services.auth_service import AuthService
from app.services.user_service import UserService
from app.schemas.user import UserCreate, UserResponse, UserUpdate
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["Authentication"])

class PasswordChangeSchema(BaseModel):
    old_password: str = Field(..., min_length=8)
    new_password: str = Field(..., min_length=8)

@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED,
    summary="Register New Patron or Artisan User Account",
    description="Registers a new user (BUYER or ARTISAN) and returns a JWT Bearer access token.",
)
async def register(user_in: UserCreate, db: Session = Depends(get_db)):
    auth_service = AuthService(db)
    user, access_token = auth_service.register_user(user_in)
    return {
        "status": "success",
        "message": "User registered successfully",
        "data": {
            "user": UserResponse.model_validate(user),
            "access_token": access_token,
            "token_type": "bearer",
        },
    }

@router.post(
    "/login",
    status_code=status.HTTP_200_OK,
    summary="User Login & JWT Token Dispatch",
    description="Authenticates credentials and dispatches a JWT Bearer access token.",
)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    auth_service = AuthService(db)
    user, access_token = auth_service.authenticate_user(form_data.username, form_data.password)
    return {
        "status": "success",
        "message": "Authentication successful",
        "data": {
            "user": UserResponse.model_validate(user),
            "access_token": access_token,
            "token_type": "bearer",
        },
    }

@router.get(
    "/me",
    status_code=status.HTTP_200_OK,
    summary="Get Currently Authenticated User",
    description="Retrieves profile details for the currently authenticated JWT bearer user.",
)
async def get_me(current_user: User = Depends(get_current_user)):
    return {
        "status": "success",
        "message": "User profile retrieved successfully",
        "data": UserResponse.model_validate(current_user),
    }

@router.put(
    "/profile",
    status_code=status.HTTP_200_OK,
    summary="Update Authenticated User Profile",
    description="Updates full name, phone, district, or avatar image for the authenticated user.",
)
async def update_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    user_service = UserService(db)
    updated_user = user_service.update_user_profile(current_user.id, user_update)
    return {
        "status": "success",
        "message": "Profile updated successfully",
        "data": UserResponse.model_validate(updated_user),
    }

@router.put(
    "/change-password",
    status_code=status.HTTP_200_OK,
    summary="Change User Password",
    description="Verifies old password and updates to a new hashed password.",
)
async def change_password(
    pwd_data: PasswordChangeSchema,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    auth_service = AuthService(db)
    auth_service.change_password(current_user.id, pwd_data.old_password, pwd_data.new_password)
    return {
        "status": "success",
        "message": "Password changed successfully",
        "data": None,
    }
