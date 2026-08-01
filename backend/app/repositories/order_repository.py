from typing import List, Optional
from sqlalchemy.orm import Session, selectinload
from sqlalchemy import distinct
from app.repositories.base import BaseRepository
from app.models.commerce import Order, OrderItem
from app.models.product import Product
from app.models.user import ArtisanProfile

class OrderRepository(BaseRepository[Order]):
    def __init__(self, db: Session):
        super().__init__(Order, db)

    def get_by_id_with_relations(self, order_id: int) -> Optional[Order]:
        return (
            self.db.query(Order)
            .options(
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.gallery),
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.category),
            )
            .filter(Order.id == order_id)
            .first()
        )

    def get_buyer_orders(self, buyer_id: int, skip: int = 0, limit: int = 100) -> List[Order]:
        return (
            self.db.query(Order)
            .options(
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.gallery),
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.category),
            )
            .filter(Order.buyer_id == buyer_id)
            .order_by(Order.created_at.desc())
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_artisan_orders(self, artisan_user_id: int, skip: int = 0, limit: int = 100) -> List[Order]:
        # An artisan can view orders containing products created by their artisan_profile
        artisan_profile = (
            self.db.query(ArtisanProfile)
            .filter(ArtisanProfile.user_id == artisan_user_id)
            .first()
        )
        if not artisan_profile:
            return []

        return (
            self.db.query(Order)
            .join(OrderItem, OrderItem.order_id == Order.id)
            .join(Product, Product.id == OrderItem.product_id)
            .filter(Product.artisan_profile_id == artisan_profile.id)
            .options(
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.gallery),
                selectinload(Order.items)
                .selectinload(OrderItem.product)
                .selectinload(Product.category),
            )
            .order_by(Order.created_at.desc())
            .distinct()
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create_order_with_items(self, order: Order, items: List[OrderItem]) -> Order:
        self.db.add(order)
        self.db.flush()
        for item in items:
            item.order_id = order.id
            self.db.add(item)
        self.db.commit()
        return self.get_by_id_with_relations(order.id)

    def update_order_status(self, order: Order, status: str, tracking_number: Optional[str] = None) -> Order:
        order.status = status
        if tracking_number:
            order.tracking_number = tracking_number
        self.db.commit()
        return self.get_by_id_with_relations(order.id)
