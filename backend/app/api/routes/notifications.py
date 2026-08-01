from typing import List
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.dependencies.auth import get_current_user
from app.models.user import User
from app.services.notification_service import NotificationService
from app.schemas.notification import NotificationResponse

router = APIRouter(prefix="/notifications", tags=["User Notifications"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="List User Notifications",
    description="Retrieves notifications for the authenticated user.",
)
async def list_notifications(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    notification_service = NotificationService(db)
    notifications = notification_service.get_user_notifications(current_user.id, skip=skip, limit=limit)
    return {
        "status": "success",
        "message": "Notifications retrieved successfully",
        "data": [NotificationResponse.model_validate(n) for n in notifications],
    }

@router.put(
    "/{notification_id}/read",
    status_code=status.HTTP_200_OK,
    summary="Mark Notification as Read",
    description="Marks a specific notification as read.",
)
async def mark_notification_read(
    notification_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    notification_service = NotificationService(db)
    notification = notification_service.mark_as_read(notification_id, current_user.id)
    return {
        "status": "success",
        "message": "Notification marked as read",
        "data": NotificationResponse.model_validate(notification) if notification else None,
    }

@router.put(
    "/read-all",
    status_code=status.HTTP_200_OK,
    summary="Mark All Notifications as Read",
    description="Marks all notifications for the authenticated user as read.",
)
async def mark_all_notifications_read(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    notification_service = NotificationService(db)
    notification_service.mark_all_as_read(current_user.id)
    return {
        "status": "success",
        "message": "All notifications marked as read",
        "data": None,
    }
