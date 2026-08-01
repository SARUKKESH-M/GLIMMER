from typing import List, Optional
from sqlalchemy.orm import Session, selectinload
from app.repositories.base import BaseRepository
from app.models.commerce import Wishlist
from app.models.product import Product

class WishlistRepository(BaseRepository[Wishlist]):
    def __init__(self, db: Session):
        super().__init__(Wishlist, db)

    def get_user_wishlist(self, buyer_id: int) -> List[Wishlist]:
        return (
            self.db.query(Wishlist)
            .options(
                selectinload(Wishlist.product).selectinload(Product.gallery),
                selectinload(Wishlist.product).selectinload(Product.category),
            )
            .filter(Wishlist.buyer_id == buyer_id)
            .order_by(Wishlist.created_at.desc())
            .all()
        )

    def get_wishlist_item(self, buyer_id: int, product_id: int) -> Optional[Wishlist]:
        return (
            self.db.query(Wishlist)
            .filter(Wishlist.buyer_id == buyer_id, Wishlist.product_id == product_id)
            .first()
        )

    def add_to_wishlist(self, buyer_id: int, product_id: int) -> Wishlist:
        item = self.get_wishlist_item(buyer_id, product_id)
        if not item:
            item = Wishlist(buyer_id=buyer_id, product_id=product_id)
            self.db.add(item)
            self.db.commit()
            self.db.refresh(item)
        return item

    def remove_from_wishlist(self, buyer_id: int, product_id: int) -> bool:
        item = self.get_wishlist_item(buyer_id, product_id)
        if item:
            self.db.delete(item)
            self.db.commit()
            return True
        return False
