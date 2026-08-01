from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field

class CategoryBase(BaseModel):
    name: str = Field(..., max_length=100)
    slug: str = Field(..., max_length=100)
    description: Optional[str] = None
    image_url: Optional[str] = None

class CategoryResponse(CategoryBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class MaterialResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    origin_region: Optional[str] = None

    class Config:
        from_attributes = True

class ProductGalleryResponse(BaseModel):
    id: int
    image_url: str
    image_type: str
    display_order: int

    class Config:
        from_attributes = True

class ProductBase(BaseModel):
    title: str = Field(..., max_length=255)
    slug: str = Field(..., max_length=255)
    short_description: str
    detailed_description: Optional[str] = None
    price: float = Field(..., gt=0)
    district: str
    crafting_time: str
    stock: int = Field(1, ge=0)
    featured: bool = False
    status: str = Field("ACTIVE", pattern="^(ACTIVE|DRAFT|ARCHIVED)$")

class ProductCreate(ProductBase):
    category_id: int
    material_ids: List[int] = []

class ProductUpdate(BaseModel):
    title: Optional[str] = None
    short_description: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    stock: Optional[int] = Field(None, ge=0)
    status: Optional[str] = None

from app.schemas.user import ArtisanProfileResponse

class ProductResponse(ProductBase):
    id: int
    artisan_profile_id: int
    category_id: int
    created_at: datetime
    updated_at: datetime
    category: Optional[CategoryResponse] = None
    artisan_profile: Optional[ArtisanProfileResponse] = None
    gallery: List[ProductGalleryResponse] = []
    materials: List[MaterialResponse] = []

    class Config:
        from_attributes = True
