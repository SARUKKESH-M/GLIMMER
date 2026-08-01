from typing import Optional
from sqlalchemy.orm import Session, selectinload
from app.repositories.base import BaseRepository
from app.models.commerce import Cart, CartItem
from app.models.product import Product

class CartRepository(BaseRepository[Cart]):
    def __init__(self, db: Session):
        super().__init__(Cart, db)

    def get_by_buyer_id(self, buyer_id: int) -> Optional[Cart]:
        return (
            self.db.query(Cart)
            .options(
                selectinload(Cart.items)
                .selectinload(CartItem.product)
                .selectinload(Product.gallery),
                selectinload(Cart.items)
                .selectinload(CartItem.product)
                .selectinload(Product.category),
            )
            .filter(Cart.buyer_id == buyer_id)
            .first()
        )

    def get_or_create_cart(self, buyer_id: int) -> Cart:
        cart = self.get_by_buyer_id(buyer_id)
        if not cart:
            cart = Cart(buyer_id=buyer_id)
            self.db.add(cart)
            self.db.commit()
            self.db.refresh(cart)
            cart = self.get_by_buyer_id(buyer_id)
        return cart

    def get_item_by_id(self, item_id: int) -> Optional[CartItem]:
        return (
            self.db.query(CartItem)
            .options(
                selectinload(CartItem.product).selectinload(Product.gallery),
                selectinload(CartItem.product).selectinload(Product.category),
            )
            .filter(CartItem.id == item_id)
            .first()
        )

    def get_item_by_product(self, cart_id: int, product_id: int) -> Optional[CartItem]:
        return (
            self.db.query(CartItem)
            .filter(CartItem.cart_id == cart_id, CartItem.product_id == product_id)
            .first()
        )

    def add_or_update_item(self, cart_id: int, product_id: int, quantity: int) -> CartItem:
        item = self.get_item_by_product(cart_id, product_id)
        if item:
            item.quantity += quantity
        else:
            item = CartItem(cart_id=cart_id, product_id=product_id, quantity=quantity)
            self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item

    def update_item_quantity(self, item: CartItem, quantity: int) -> Optional[CartItem]:
        if quantity <= 0:
            self.db.delete(item)
            self.db.commit()
            return None
        item.quantity = quantity
        self.db.commit()
        self.db.refresh(item)
        return item

    def remove_item(self, item: CartItem) -> None:
        self.db.delete(item)
        self.db.commit()

    def clear_cart(self, cart_id: int) -> None:
        self.db.query(CartItem).filter(CartItem.cart_id == cart_id).delete(synchronize_session=False)
        self.db.commit()
