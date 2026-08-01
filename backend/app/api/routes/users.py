from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.services.user_service import UserService
from app.schemas.user import UserResponse, UserUpdate
from app.api.dependencies.auth import get_current_user, require_roles
from app.models.user import User
from fastapi import HTTPException

router = APIRouter(prefix="/users", tags=["Users & Patrons"])

@router.get(
    "/{user_id}",
    status_code=status.HTTP_200_OK,
    summary="Get User Details by ID",
    description="Retrieves public profile information for a specific user ID.",
)
async def get_user_by_id(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user_service = UserService(db)
    user = user_service.get_user_by_id(user_id)
    return {
        "status": "success",
        "message": "User details retrieved successfully",
        "data": UserResponse.model_validate(user),
    }

@router.put(
    "/{user_id}",
    status_code=status.HTTP_200_OK,
    summary="Update User Profile by ID",
    description="Updates user profile information for self or admin.",
)
async def update_user(
    user_id: int,
    user_update: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id and current_user.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: You can only update your own user profile.",
        )
    user_service = UserService(db)
    updated_user = user_service.update_user_profile(user_id, user_update)
    return {
        "status": "success",
        "message": "User profile updated successfully",
        "data": UserResponse.model_validate(updated_user),
    }
