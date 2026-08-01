from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.dependencies.auth import get_current_user
from app.models.user import User
from app.services.wishlist_service import WishlistService
from app.schemas.commerce import WishlistResponse

router = APIRouter(prefix="/wishlist", tags=["Wishlist Management"])

@router.get(
    "",
    status_code=status.HTTP_200_OK,
    summary="List User Wishlist",
    description="Retrieves all wishlisted products for the authenticated user.",
)
async def get_wishlist(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    wishlist_service = WishlistService(db)
    items = wishlist_service.get_user_wishlist(current_user.id)
    return {
        "status": "success",
        "message": "Wishlist retrieved successfully",
        "data": [WishlistResponse.model_validate(item) for item in items],
    }

@router.post(
    "/{product_id}",
    status_code=status.HTTP_201_CREATED,
    summary="Add Product to Wishlist",
    description="Adds a product to the user's wishlist if not already present.",
)
async def add_to_wishlist(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    wishlist_service = WishlistService(db)
    item = wishlist_service.add_to_wishlist(current_user.id, product_id)
    return {
        "status": "success",
        "message": "Product added to wishlist",
        "data": WishlistResponse.model_validate(item),
    }

@router.delete(
    "/{product_id}",
    status_code=status.HTTP_200_OK,
    summary="Remove Product from Wishlist",
    description="Removes a product from the user's wishlist.",
)
async def remove_from_wishlist(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    wishlist_service = WishlistService(db)
    items = wishlist_service.remove_from_wishlist(current_user.id, product_id)
    return {
        "status": "success",
        "message": "Product removed from wishlist",
        "data": [WishlistResponse.model_validate(item) for item in items],
    }
