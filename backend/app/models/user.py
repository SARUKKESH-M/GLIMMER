from datetime import datetime
from typing import Optional, List
from sqlalchemy import String, Boolean, Text, Integer, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.core.constants import UserRole

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    full_name: Mapped[str] = mapped_column(String(150), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    role: Mapped[str] = mapped_column(String(20), default=UserRole.BUYER, nullable=False, index=True)
    district: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    profile_image: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    artisan_profile: Mapped[Optional["ArtisanProfile"]] = relationship("ArtisanProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    cart: Mapped[Optional["Cart"]] = relationship("Cart", back_populates="buyer", uselist=False, cascade="all, delete-orphan")
    orders: Mapped[List["Order"]] = relationship("Order", back_populates="buyer", cascade="all, delete-orphan")
    reviews: Mapped[List["Review"]] = relationship("Review", back_populates="buyer", cascade="all, delete-orphan")
    wishlist_items: Mapped[List["Wishlist"]] = relationship("Wishlist", back_populates="buyer", cascade="all, delete-orphan")
    notifications: Mapped[List["Notification"]] = relationship("Notification", back_populates="user", cascade="all, delete-orphan")

class ArtisanProfile(Base):
    __tablename__ = "artisan_profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    biography: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    experience_years: Mapped[Optional[int]] = mapped_column(Integer, default=0, nullable=True)
    specialization: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    workshop_name: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    workshop_location: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    heritage_generation: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    awards: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    verified: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    featured: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    user: Mapped["User"] = relationship("User", back_populates="artisan_profile")
    gallery: Mapped[List["ArtisanGallery"]] = relationship("ArtisanGallery", back_populates="artisan_profile", cascade="all, delete-orphan")
    products: Mapped[List["Product"]] = relationship("Product", back_populates="artisan_profile", cascade="all, delete-orphan")

class ArtisanGallery(Base):
    __tablename__ = "artisan_gallery"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    artisan_profile_id: Mapped[int] = mapped_column(Integer, ForeignKey("artisan_profiles.id", ondelete="CASCADE"), nullable=False)
    image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    image_type: Mapped[str] = mapped_column(String(50), default="PORTRAIT", nullable=False) # PORTRAIT, WORKSHOP, CRAFTING, AWARDS, FAMILY
    caption: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    artisan_profile: Mapped["ArtisanProfile"] = relationship("ArtisanProfile", back_populates="gallery")
