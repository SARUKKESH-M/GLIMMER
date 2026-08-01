import uuid
import time
from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.order_repository import OrderRepository
from app.repositories.cart_repository import CartRepository
from app.repositories.product_repository import ProductRepository
from app.services.notification_service import NotificationService
from app.models.commerce import Order, OrderItem
from app.models.user import User, ArtisanProfile
from app.core.constants import UserRole, OrderStatus

class OrderService:
    def __init__(self, db: Session):
        self.db = db
        self.order_repo = OrderRepository(db)
        self.cart_repo = CartRepository(db)
        self.product_repo = ProductRepository(db)
        self.notification_service = NotificationService(db)

    def create_order(self, buyer_id: int, shipping_address: str, payment_method: str = "UPI") -> Order:
        cart = self.cart_repo.get_by_buyer_id(buyer_id)
        if not cart or not cart.items:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot place order: Cart is empty",
            )

        # Validate stock & active status for all items in cart
        total_amount = 0.0
        order_items = []
        artisan_user_ids = []

        for item in cart.items:
            product = item.product
            if not product:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Product with ID {item.product_id} not found",
                )
            if product.status != "ACTIVE":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Product '{product.title}' is no longer active",
                )
            if product.stock < item.quantity:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Product '{product.title}' has insufficient stock (available: {product.stock}, requested: {item.quantity})",
                )

            item_total = product.price * item.quantity
            total_amount += item_total

            # Prepare OrderItem
            order_item = OrderItem(
                product_id=product.id,
                price_at_purchase=product.price,
                quantity=item.quantity,
            )
            order_items.append(order_item)

            # Deduct stock
            product.stock -= item.quantity

            # Collect artisan user id for notifications
            if product.artisan_profile and product.artisan_profile.user_id:
                artisan_user_ids.append(product.artisan_profile.user_id)

        # Generate unique order number
        order_number = f"GLM-{int(time.time())}-{uuid.uuid4().hex[:6].upper()}"

        new_order = Order(
            order_number=order_number,
            buyer_id=buyer_id,
            total_amount=round(total_amount, 2),
            status=OrderStatus.PENDING,
            payment_method=payment_method,
            shipping_address=shipping_address,
        )

        created_order = self.order_repo.create_order_with_items(new_order, order_items)

        # Clear buyer cart
        self.cart_repo.clear_cart(cart.id)

        # Dispatch notifications
        self.notification_service.notify_order_placed(
            buyer_id=buyer_id,
            order_number=order_number,
            artisan_user_ids=artisan_user_ids,
        )

        return created_order

    def get_buyer_orders(self, buyer_id: int, skip: int = 0, limit: int = 100) -> List[Order]:
        return self.order_repo.get_buyer_orders(buyer_id, skip=skip, limit=limit)

    def get_artisan_orders(self, artisan_user_id: int, skip: int = 0, limit: int = 100) -> List[Order]:
        return self.order_repo.get_artisan_orders(artisan_user_id, skip=skip, limit=limit)

    def get_order_details(self, current_user: User, order_id: int) -> Order:
        order = self.order_repo.get_by_id_with_relations(order_id)
        if not order:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Order not found",
            )

        # Check permission: buyer, artisan of items in order, or admin
        if current_user.role == UserRole.ADMIN or order.buyer_id == current_user.id:
            return order

        if current_user.role == UserRole.ARTISAN:
            artisan_profile = (
                self.db.query(ArtisanProfile)
                .filter(ArtisanProfile.user_id == current_user.id)
                .first()
            )
            if artisan_profile:
                for item in order.items:
                    if item.product and item.product.artisan_profile_id == artisan_profile.id:
                        return order

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden for this order",
        )

    def update_order_status(
        self, current_user: User, order_id: int, new_status: str, tracking_number: Optional[str] = None
    ) -> Order:
        order = self.order_repo.get_by_id_with_relations(order_id)
        if not order:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Order not found",
            )

        new_status_upper = new_status.upper()
        allowed_statuses = [
            OrderStatus.PENDING,
            OrderStatus.ACCEPTED,
            OrderStatus.PREPARING,
            OrderStatus.SHIPPED,
            OrderStatus.DELIVERED,
            OrderStatus.CANCELLED,
        ]

        if new_status_upper not in allowed_statuses:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status '{new_status}'. Allowed statuses: {allowed_statuses}",
            )

        # Role-based validation
        if current_user.role == UserRole.BUYER:
            if order.buyer_id != current_user.id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Access forbidden: You cannot modify this order",
                )
            if new_status_upper != OrderStatus.CANCELLED:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Buyers can only cancel pending orders",
                )
            if order.status != OrderStatus.PENDING:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Cannot cancel order that is no longer pending",
                )

        elif current_user.role == UserRole.ARTISAN:
            artisan_profile = (
                self.db.query(ArtisanProfile)
                .filter(ArtisanProfile.user_id == current_user.id)
                .first()
            )
            is_artisan_of_order = False
            if artisan_profile:
                for item in order.items:
                    if item.product and item.product.artisan_profile_id == artisan_profile.id:
                        is_artisan_of_order = True
                        break
            if not is_artisan_of_order:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Access forbidden: Order does not contain your products",
                )

        # If transitioning to CANCELLED, restore product stock
        if new_status_upper == OrderStatus.CANCELLED and order.status != OrderStatus.CANCELLED:
            for item in order.items:
                if item.product:
                    item.product.stock += item.quantity

        updated_order = self.order_repo.update_order_status(
            order, new_status_upper, tracking_number=tracking_number
        )

        # Notify buyer of status update
        self.notification_service.notify_order_status_change(
            buyer_id=order.buyer_id,
            order_number=order.order_number,
            new_status=new_status_upper,
        )

        return updated_order

    def cancel_order(self, current_user: User, order_id: int) -> Order:
        return self.update_order_status(current_user, order_id, OrderStatus.CANCELLED)
