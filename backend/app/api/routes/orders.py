from typing import List, Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.dependencies.auth import get_current_user
from app.models.user import User
from app.core.constants import UserRole
from app.services.order_service import OrderService
from app.schemas.commerce import OrderCreate, OrderStatusUpdate, OrderResponse

router = APIRouter(prefix="/orders", tags=["Patronage Orders & Logistics"])

@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    summary="Place New Order from Shopping Cart",
    description="Creates an order using products in the buyer's cart, validates stock, deducts inventory, and clears the cart.",
)
async def create_order(
    order_in: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order_service = OrderService(db)
    order = order_service.create_order(
        buyer_id=current_user.id,
        shipping_address=order_in.shipping_address,
        payment_method=order_in.payment_method,
    )
    return {
        "status": "success",
        "message": "Order placed successfully",
        "data": OrderResponse.model_validate(order),
    }

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="View Orders List",
    description="Lists orders for the authenticated user. Buyers receive their order history; Artisans receive incoming orders containing their products.",
)
async def list_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order_service = OrderService(db)
    if current_user.role == UserRole.ARTISAN:
        orders = order_service.get_artisan_orders(current_user.id, skip=skip, limit=limit)
    else:
        orders = order_service.get_buyer_orders(current_user.id, skip=skip, limit=limit)

    return {
        "status": "success",
        "message": "Orders retrieved successfully",
        "data": [OrderResponse.model_validate(o) for o in orders],
    }

@router.get(
    "/{order_id}",
    status_code=status.HTTP_200_OK,
    summary="View Order Details",
    description="Retrieves full order details including line items, product info, shipping address, and tracking status.",
)
async def get_order_details(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order_service = OrderService(db)
    order = order_service.get_order_details(current_user, order_id)
    return {
        "status": "success",
        "message": "Order details retrieved successfully",
        "data": OrderResponse.model_validate(order),
    }

@router.put(
    "/{order_id}/status",
    status_code=status.HTTP_200_OK,
    summary="Update Order Status",
    description="Updates order lifecycle status (PENDING -> ACCEPTED -> PREPARING -> SHIPPED -> DELIVERED or CANCELLED). Artisans update fulfillment status; Buyers can cancel pending orders.",
)
async def update_order_status(
    order_id: int,
    status_in: OrderStatusUpdate,
    tracking_number: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order_service = OrderService(db)
    order = order_service.update_order_status(
        current_user=current_user,
        order_id=order_id,
        new_status=status_in.status,
        tracking_number=tracking_number,
    )
    return {
        "status": "success",
        "message": f"Order status updated to {order.status}",
        "data": OrderResponse.model_validate(order),
    }

@router.delete(
    "/{order_id}",
    status_code=status.HTTP_200_OK,
    summary="Cancel Pending Order",
    description="Cancels a pending order placed by the buyer and restores product stock.",
)
async def cancel_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order_service = OrderService(db)
    order = order_service.cancel_order(current_user, order_id)
    return {
        "status": "success",
        "message": "Order cancelled successfully",
        "data": OrderResponse.model_validate(order),
    }
