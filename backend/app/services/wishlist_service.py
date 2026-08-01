from typing import List
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.repositories.wishlist_repository import WishlistRepository
from app.repositories.product_repository import ProductRepository
from app.models.commerce import Wishlist

class WishlistService:
    def __init__(self, db: Session):
        self.db = db
        self.wishlist_repo = WishlistRepository(db)
        self.product_repo = ProductRepository(db)

    def get_user_wishlist(self, buyer_id: int) -> List[Wishlist]:
        return self.wishlist_repo.get_user_wishlist(buyer_id)

    def add_to_wishlist(self, buyer_id: int, product_id: int) -> Wishlist:
        product = self.product_repo.get_by_id(product_id)
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found",
            )
        return self.wishlist_repo.add_to_wishlist(buyer_id, product_id)

    def remove_from_wishlist(self, buyer_id: int, product_id: int) -> List[Wishlist]:
        removed = self.wishlist_repo.remove_from_wishlist(buyer_id, product_id)
        if not removed:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found in wishlist",
            )
        return self.wishlist_repo.get_user_wishlist(buyer_id)
