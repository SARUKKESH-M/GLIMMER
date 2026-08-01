from typing import List, Optional
from sqlalchemy.orm import Session
from app.repositories.notification_repository import NotificationRepository
from app.models.notification import Notification

class NotificationService:
    def __init__(self, db: Session):
        self.db = db
        self.notification_repo = NotificationRepository(db)

    def create_notification(
        self, user_id: int, title: str, message: str, notification_type: str = "INFO"
    ) -> Notification:
        return self.notification_repo.create_notification(
            user_id=user_id,
            title=title,
            message=message,
            notification_type=notification_type,
        )

    def get_user_notifications(self, user_id: int, skip: int = 0, limit: int = 50) -> List[Notification]:
        return self.notification_repo.get_user_notifications(user_id, skip=skip, limit=limit)

    def mark_as_read(self, notification_id: int, user_id: int) -> Optional[Notification]:
        return self.notification_repo.mark_as_read(notification_id, user_id)

    def mark_all_as_read(self, user_id: int) -> None:
        self.notification_repo.mark_all_as_read(user_id)

    # Event helper functions
    def notify_order_placed(self, buyer_id: int, order_number: str, artisan_user_ids: List[int]) -> None:
        # Notify buyer
        self.create_notification(
            user_id=buyer_id,
            title="Order Confirmed",
            message=f"Your order #{order_number} has been placed successfully.",
            notification_type="ORDER",
        )
        # Notify artisans
        for artisan_id in set(artisan_user_ids):
            self.create_notification(
                user_id=artisan_id,
                title="New Order Received",
                message=f"You have received a new order #{order_number} for your craft.",
                notification_type="ORDER",
            )

    def notify_order_status_change(self, buyer_id: int, order_number: str, new_status: str) -> None:
        title = f"Order Status Update: {new_status.title()}"
        message = f"Your order #{order_number} status has been updated to '{new_status}'."
        self.create_notification(
            user_id=buyer_id,
            title=title,
            message=message,
            notification_type="ORDER",
        )

    def notify_story_published(self, user_id: int, story_title: str) -> None:
        self.create_notification(
            user_id=user_id,
            title="Documentary Story Published",
            message=f"Your craft story '{story_title}' is now live on GLIMMER.",
            notification_type="SYSTEM",
        )
