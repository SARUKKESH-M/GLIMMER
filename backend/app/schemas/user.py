from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field

class UserBase(BaseModel):
    full_name: str = Field(..., max_length=150)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    role: str = Field("BUYER", pattern="^(BUYER|ARTISAN|ADMIN)$")
    district: Optional[str] = Field(None, max_length=100)
    profile_image: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(..., min_length=8)

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    district: Optional[str] = None
    profile_image: Optional[str] = None

class UserResponse(UserBase):
    id: int
    is_verified: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class ArtisanGalleryResponse(BaseModel):
    id: int
    image_url: str
    image_type: str
    caption: Optional[str] = None

    class Config:
        from_attributes = True

class ArtisanProfileBase(BaseModel):
    biography: Optional[str] = None
    experience_years: Optional[int] = Field(0, ge=0)
    specialization: Optional[str] = None
    workshop_name: Optional[str] = None
    workshop_location: Optional[str] = None
    heritage_generation: Optional[str] = None
    awards: Optional[str] = None

class ArtisanProfileResponse(ArtisanProfileBase):
    id: int
    user_id: int
    verified: bool
    featured: bool
    created_at: datetime
    user: Optional[UserResponse] = None
    gallery: List[ArtisanGalleryResponse] = []

    class Config:
        from_attributes = True
