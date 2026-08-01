from datetime import datetime
from typing import Optional, List
from sqlalchemy import String, Text, Integer, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base

class DocumentaryStory(Base):
    __tablename__ = "documentary_stories"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    product_id: Mapped[int] = mapped_column(Integer, ForeignKey("products.id", ondelete="CASCADE"), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    introduction: Mapped[str] = mapped_column(Text, nullable=False)
    origin: Mapped[str] = mapped_column(Text, nullable=False)
    historical_summary: Mapped[Text] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    product: Mapped["Product"] = relationship("Product", back_populates="story")
    chapters: Mapped[List["StoryChapter"]] = relationship("StoryChapter", back_populates="story", cascade="all, delete-orphan", order_by="StoryChapter.order_number")

class StoryChapter(Base):
    __tablename__ = "story_chapters"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    story_id: Mapped[int] = mapped_column(Integer, ForeignKey("documentary_stories.id", ondelete="CASCADE"), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    order_number: Mapped[int] = mapped_column(Integer, nullable=False)
    narrative: Mapped[str] = mapped_column(Text, nullable=False)
    estimated_reading_time: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    story: Mapped["DocumentaryStory"] = relationship("DocumentaryStory", back_populates="chapters")
    media: Mapped[List["ChapterMedia"]] = relationship("ChapterMedia", back_populates="chapter", cascade="all, delete-orphan")

class ChapterMedia(Base):
    __tablename__ = "chapter_media"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    chapter_id: Mapped[int] = mapped_column(Integer, ForeignKey("story_chapters.id", ondelete="CASCADE"), nullable=False)
    media_url: Mapped[str] = mapped_column(String(500), nullable=False)
    media_type: Mapped[str] = mapped_column(String(50), default="IMAGE", nullable=False) # IMAGE, VIDEO, AUDIO
    caption: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    display_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    chapter: Mapped["StoryChapter"] = relationship("StoryChapter", back_populates="media")

class HeritageTimeline(Base):
    __tablename__ = "heritage_timeline"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, autoincrement=True)
    year: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    short_story: Mapped[str] = mapped_column(Text, nullable=False)
    background: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    cultural_importance: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    royal_patronage: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    display_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
