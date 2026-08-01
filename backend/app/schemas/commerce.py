from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field
from app.schemas.product import ProductResponse

class CartItemAdd(BaseModel):
    product_id: int
    quantity: int = Field(1, ge=1)

class CartItemUpdate(BaseModel):
    quantity: int = Field(..., ge=0)

class CartItemResponse(BaseModel):
    id: int
    cart_id: int
    product_id: int
    quantity: int
    created_at: datetime
    product: Optional[ProductResponse] = None

    class Config:
        from_attributes = True

class CartResponse(BaseModel):
    id: int
    buyer_id: int
    created_at: datetime
    updated_at: datetime
    items: List[CartItemResponse] = []
    total_amount: float = 0.0

    class Config:
        from_attributes = True

class WishlistResponse(BaseModel):
    id: int
    buyer_id: int
    product_id: int
    created_at: datetime
    product: Optional[ProductResponse] = None

    class Config:
        from_attributes = True

class OrderItemResponse(BaseModel):
    id: int
    order_id: int
    product_id: int
    price_at_purchase: float
    quantity: int
    created_at: datetime
    product: Optional[ProductResponse] = None

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    shipping_address: str = Field(..., min_length=5)
    payment_method: str = Field("UPI", max_length=50)

class OrderStatusUpdate(BaseModel):
    status: str = Field(..., description="OrderStatus: PENDING, ACCEPTED, PREPARING, SHIPPED, DELIVERED, CANCELLED")

class OrderResponse(BaseModel):
    id: int
    order_number: str
    buyer_id: int
    total_amount: float
    status: str
    payment_method: str
    shipping_address: str
    tracking_number: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True

class ReviewCreate(BaseModel):
    product_id: int
    rating: int = Field(..., ge=1, le=5)
    review_text: Optional[str] = None

class ReviewResponse(ReviewCreate):
    id: int
    buyer_id: int
    created_at: datetime

    class Config:
        from_attributes = True

