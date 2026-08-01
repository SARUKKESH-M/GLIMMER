from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.dependencies.auth import get_current_user
from app.models.user import User
from app.services.cart_service import CartService
from app.schemas.commerce import CartItemAdd, CartItemUpdate, CartResponse

router = APIRouter(prefix="/cart", tags=["Shopping Cart Management"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="View Shopping Cart",
    description="Retrieves the active shopping cart and items for the authenticated buyer.",
)
async def get_cart(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_service = CartService(db)
    cart = cart_service.get_user_cart(current_user.id)
    return {
        "status": "success",
        "message": "Cart retrieved successfully",
        "data": CartResponse.model_validate(cart),
    }

@router.post(
    "/items",
    status_code=status.HTTP_201_CREATED,
    summary="Add Product to Cart",
    description="Adds a product to the cart or increments its quantity if already present.",
)
async def add_item_to_cart(
    item_in: CartItemAdd,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_service = CartService(db)
    cart = cart_service.add_item(current_user.id, item_in.product_id, item_in.quantity)
    return {
        "status": "success",
        "message": "Product added to cart",
        "data": CartResponse.model_validate(cart),
    }

@router.put(
    "/items/{item_id}",
    status_code=status.HTTP_200_OK,
    summary="Update Cart Item Quantity",
    description="Updates quantity of a cart item. If quantity is set to 0, item is removed.",
)
async def update_cart_item(
    item_id: int,
    item_in: CartItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_service = CartService(db)
    cart = cart_service.update_item_quantity(current_user.id, item_id, item_in.quantity)
    return {
        "status": "success",
        "message": "Cart item updated successfully",
        "data": CartResponse.model_validate(cart),
    }

@router.delete(
    "/items/{item_id}",
    status_code=status.HTTP_200_OK,
    summary="Remove Product from Cart",
    description="Deletes a specific item from the buyer's cart.",
)
async def remove_cart_item(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_service = CartService(db)
    cart = cart_service.remove_item(current_user.id, item_id)
    return {
        "status": "success",
        "message": "Item removed from cart",
        "data": CartResponse.model_validate(cart),
    }

@router.delete(
    "",
    status_code=status.HTTP_200_OK,
    summary="Clear Shopping Cart",
    description="Removes all items from the buyer's cart.",
)
async def clear_cart(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_service = CartService(db)
    cart = cart_service.clear_cart(current_user.id)
    return {
        "status": "success",
        "message": "Cart cleared successfully",
        "data": CartResponse.model_validate(cart),
    }
