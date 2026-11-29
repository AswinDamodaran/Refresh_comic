from app.database import Base
from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    Text,
    Float,
    DateTime,
    ForeignKey,
    UniqueConstraint,
)
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship


class User(Base):
    __tablename__ = "user"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_admin = Column(Boolean, default=False)


class Comic(Base):
    __tablename__ = "comics"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, unique=True)
    description = Column(Text, default="...")
    genre = Column(String)
    views = Column(Integer, default=0, index=True)
    cover_image_url = Column(String, nullable=False)
    banner_image_url = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    chapters = relationship(
        "Chapter", back_populates="comic", cascade="all, delete-orphan"
    )
    ratings = relationship("ComicRating", back_populates="comic", cascade="all, delete-orphan")


class ComicRating(Base):
    __tablename__ = "comic_ratings"
    __table_args__ = (UniqueConstraint("comic_id", "user_id", name="uq_comic_rating_user"),)

    id = Column(Integer, primary_key=True, index=True)
    comic_id = Column(Integer, ForeignKey("comics.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("user.id", ondelete="CASCADE"), nullable=False, index=True)
    value = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    comic = relationship("Comic", back_populates="ratings")


class ComicRatingSample(Base):
    __tablename__ = "comic_rating_samples"

    id = Column(Integer, primary_key=True, index=True)
    comic_id = Column(Integer, ForeignKey("comics.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    average = Column(Float, nullable=False)
    count = Column(Integer, nullable=False)


class Chapter(Base):
    __tablename__ = "chapters"
    id = Column(Integer, primary_key=True, index=True)
    comic_id = Column(Integer, ForeignKey("comics.id"), nullable=False)
    chapter_number = Column(Float, nullable=False)
    title = Column(String, default="")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    comic = relationship("Comic", back_populates="chapters")
    pages = relationship(
        "ChapterPage", back_populates="chapter", cascade="all, delete-orphan"
    )


class ChapterPage(Base):
    __tablename__ = "chapter_pages"
    id = Column(Integer, primary_key=True, index=True)
    chapter_id = Column(Integer, ForeignKey("chapters.id"), nullable=False)
    page_number = Column(Integer, nullable=False)
    image_url = Column(String, nullable=False)

    chapter = relationship("Chapter", back_populates="pages")
