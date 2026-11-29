from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class ChapterPageOut(BaseModel):
    id: int
    page_number: int
    image_url: str

    class Config:
        from_attributes = True


class ChapterBaseOut(BaseModel):
    id: int
    chapter_number: float
    title: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class ChapterDetailOut(ChapterBaseOut):
    comic_id: int
    pages: list[ChapterPageOut]


class ComicBaseOut(BaseModel):
    id: int
    title: str
    description: str
    genre: str
    cover_image_url: str
    banner_image_url: str
    updated_at: datetime
    views: int
    rating_average: float
    rating_count: int
    rating_is_sample: bool

    class Config:
        from_attributes = True


class ComicPageOut(BaseModel):
    items: list[ComicBaseOut]
    total: int
    page: int
    limit: int


class ComicDetailOut(ComicBaseOut):
    chapters: list[ChapterBaseOut]


class ComicRatingIn(BaseModel):
    value: int


class ComicRatingOut(BaseModel):
    value: int
    rating_average: float
    rating_count: int
    rating_is_sample: bool


# users


class UserRegister(BaseModel):
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    is_admin: bool

    class config:
        from_attributes = True
