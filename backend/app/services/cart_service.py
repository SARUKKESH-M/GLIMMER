from typing import Dict, Any
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.repositories.cart_repository import CartRepository
from app.repositories.product_repository import ProductRepository
from app.models.commerce import Cart

class CartService:
    def __init__(self, db: Session):
        self.db = db
        self.cart_repo = CartRepository(db)
        self.product_repo = ProductRepository(db)

    def _calculate_total(self, cart: Cart) -> float:
        total = 0.0
        if cart and cart.items:
            for item in cart.items:
                if item.product:
                    total += item.product.price * item.quantity
        return round(total, 2)

    def get_user_cart(self, buyer_id: int) -> Cart:
        cart = self.cart_repo.get_or_create_cart(buyer_id)
        cart.total_amount = self._calculate_total(cart)
        return cart

    def add_item(self, buyer_id: int, product_id: int, quantity: int = 1) -> Cart:
        product = self.product_repo.get_by_id(product_id)
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found",
            )
        if product.status != "ACTIVE":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Product is not available for purchase",
            )

        cart = self.cart_repo.get_or_create_cart(buyer_id)
        existing_item = self.cart_repo.get_item_by_product(cart.id, product_id)
        
        new_quantity = quantity
        if existing_item:
            new_quantity += existing_item.quantity

        if product.stock < new_quantity:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Requested quantity ({new_quantity}) exceeds available stock ({product.stock})",
            )

        self.cart_repo.add_or_update_item(cart.id, product_id, quantity)
        updated_cart = self.cart_repo.get_by_buyer_id(buyer_id)
        updated_cart.total_amount = self._calculate_total(updated_cart)
        return updated_cart

    def update_item_quantity(self, buyer_id: int, item_id: int, quantity: int) -> Cart:
        cart = self.cart_repo.get_or_create_cart(buyer_id)
        item = self.cart_repo.get_item_by_id(item_id)

        if not item or item.cart_id != cart.id:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Cart item not found",
            )

        if quantity > 0:
            if item.product and item.product.stock < quantity:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Requested quantity ({quantity}) exceeds available stock ({item.product.stock})",
                )

        self.cart_repo.update_item_quantity(item, quantity)
        updated_cart = self.cart_repo.get_by_buyer_id(buyer_id)
        updated_cart.total_amount = self._calculate_total(updated_cart)
        return updated_cart

    def remove_item(self, buyer_id: int, item_id: int) -> Cart:
        cart = self.cart_repo.get_or_create_cart(buyer_id)
        item = self.cart_repo.get_item_by_id(item_id)

        if not item or item.cart_id != cart.id:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Cart item not found",
            )

        self.cart_repo.remove_item(item)
        updated_cart = self.cart_repo.get_by_buyer_id(buyer_id)
        updated_cart.total_amount = self._calculate_total(updated_cart)
        return updated_cart

    def clear_cart(self, buyer_id: int) -> Cart:
        cart = self.cart_repo.get_or_create_cart(buyer_id)
        self.cart_repo.clear_cart(cart.id)
        updated_cart = self.cart_repo.get_by_buyer_id(buyer_id)
        updated_cart.total_amount = 0.0
        return updated_cart
