from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import ensure_schema, get_db
from app.deps import get_current_user
from app.routers.auth import router as auth_router

ensure_schema()

app = FastAPI(title="Comic Reader")
app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_headers=["*"],
    allow_methods=["*"],
    allow_credentials=True,
)


def comic_out(comic, average, count, sample_average=None, sample_count=0):
    is_sample = not count and bool(sample_count)
    return {
        "id": comic.id,
        "title": comic.title,
        "description": comic.description,
        "genre": comic.genre,
        "cover_image_url": comic.cover_image_url,
        "banner_image_url": comic.banner_image_url,
        "updated_at": comic.updated_at,
        "views": comic.views,
        "rating_average": round(float(average if count else sample_average or 0), 1),
        "rating_count": count if count else sample_count or 0,
        "rating_is_sample": is_sample,
    }


def comic_rating_rows(query):
    return (
        query.outerjoin(models.ComicRating, models.ComicRating.comic_id == models.Comic.id)
        .outerjoin(models.ComicRatingSample, models.ComicRatingSample.comic_id == models.Comic.id)
        .group_by(models.Comic.id)
        .group_by(models.ComicRatingSample.id)
        .with_entities(
            models.Comic,
            func.avg(models.ComicRating.value),
            func.count(models.ComicRating.id),
            models.ComicRatingSample.average,
            models.ComicRatingSample.count,
        )
    )


@app.get("/api/comics/all", response_model=list[schemas.ComicBaseOut])
def get_all_comics(db: Session = Depends(get_db)):
    query = db.query(models.Comic).order_by(models.Comic.updated_at.desc(), models.Comic.id.desc())
    rows = comic_rating_rows(query).all()
    return [comic_out(*row) for row in rows]


@app.get("/api/genres", response_model=list[str])
def get_genres(db: Session = Depends(get_db)):
    genre_rows = db.query(models.Comic.genre).filter(models.Comic.genre.isnot(None)).distinct().all()
    genres = {
        genre.strip()
        for (genre_list,) in genre_rows
        for genre in (genre_list or "").split(",")
        if genre.strip()
    }
    return sorted(genres, key=str.casefold)


@app.get("/api/comics", response_model=schemas.ComicPageOut)
def get_comics(
    sort: Optional[str] = Query("latest", description="Sort by latest, popular, or title"),
    page: int = Query(1, ge=1),
    genre: Optional[str] = Query(None, description="Filter by genre"),
    search: Optional[str] = Query(None, min_length=1, max_length=100, description="Search comic titles and descriptions"),
    limit: int = Query(18, ge=1, le=100, description="Max items to return"),
    db: Session = Depends(get_db),
):
    query = db.query(models.Comic)
    if genre:
        query = query.filter(models.Comic.genre.ilike(f"%{genre}%"))
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(or_(models.Comic.title.ilike(term), models.Comic.description.ilike(term), models.Comic.genre.ilike(term)))
    if sort == "popular":
        query = query.order_by(models.Comic.views.desc(), models.Comic.id.desc())
    elif sort == "title":
        query = query.order_by(models.Comic.title.asc(), models.Comic.id.asc())
    else:
        query = query.order_by(models.Comic.updated_at.desc(), models.Comic.id.desc())

    total = query.count()
    rows = comic_rating_rows(query).offset((page - 1) * limit).limit(limit).all()
    return {
        "items": [comic_out(*row) for row in rows],
        "total": total,
        "page": page,
        "limit": limit,
    }


@app.post("/api/comics/{comic_id}/rating", response_model=schemas.ComicRatingOut)
def rate_comic(
    comic_id: int,
    payload: schemas.ComicRatingIn,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if payload.value < 1 or payload.value > 5:
        raise HTTPException(status_code=422, detail="Rating must be between 1 and 5")
    if db.get(models.Comic, comic_id) is None:
        raise HTTPException(status_code=404, detail="Comic not found")

    rating = db.query(models.ComicRating).filter_by(comic_id=comic_id, user_id=current_user.id).first()
    if rating:
        rating.value = payload.value
    else:
        db.add(models.ComicRating(comic_id=comic_id, user_id=current_user.id, value=payload.value))
    db.commit()

    average, count = db.query(func.avg(models.ComicRating.value), func.count(models.ComicRating.id)).filter(
        models.ComicRating.comic_id == comic_id
    ).one()
    return {
        "value": payload.value,
        "rating_average": round(float(average or 0), 1),
        "rating_count": count,
        "rating_is_sample": False,
    }


@app.get("/api/comics/{comic_id}/rating", response_model=schemas.ComicRatingOut)
def get_comic_rating(
    comic_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if db.get(models.Comic, comic_id) is None:
        raise HTTPException(status_code=404, detail="Comic not found")
    rating = db.query(models.ComicRating).filter_by(comic_id=comic_id, user_id=current_user.id).first()
    average, count = db.query(func.avg(models.ComicRating.value), func.count(models.ComicRating.id)).filter(
        models.ComicRating.comic_id == comic_id
    ).one()
    sample = db.query(models.ComicRatingSample).filter_by(comic_id=comic_id).first()
    is_sample = not count and sample is not None
    return {
        "value": rating.value if rating else 0,
        "rating_average": round(float(average if count else sample.average if sample else 0), 1),
        "rating_count": count if count else sample.count if sample else 0,
        "rating_is_sample": is_sample,
    }


@app.get("/api/comics/{comic_id}", response_model=schemas.ComicDetailOut)
def get_comic(comic_id: int, db: Session = Depends(get_db)):
    comic = db.query(models.Comic).filter(models.Comic.id == comic_id).first()
    if not comic:
        raise HTTPException(status_code=404, detail="Comic not found")

    comic.views += 1
    db.commit()
    db.refresh(comic)

    average, count = db.query(func.avg(models.ComicRating.value), func.count(models.ComicRating.id)).filter(
        models.ComicRating.comic_id == comic.id
    ).one()
    sample = db.query(models.ComicRatingSample).filter_by(comic_id=comic.id).first()
    result = comic_out(comic, average, count, sample.average if sample else None, sample.count if sample else 0)
    result["chapters"] = comic.chapters
    return result


@app.get("/api/chapters/{chapter_id}", response_model=schemas.ChapterDetailOut)
def get_chapter(chapter_id: int, db: Session = Depends(get_db)):
    chapter = db.get(models.Chapter, chapter_id)
    if chapter is None:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return chapter
