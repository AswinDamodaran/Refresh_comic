from fastapi import Depends, FastAPI, HTTPException, Query
from app import models, schemas
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.database import ensure_schema, get_db
from app.routers.auth import router as auth_router
from typing import Optional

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


@app.get("/api/comics/all", response_model=list[schemas.ComicBaseOut])
def get_all_comics(db: Session = Depends(get_db)):
    """Return every comic, ordered from most recently updated to oldest."""
    return (
        db.query(models.Comic)
        .order_by(models.Comic.updated_at.desc(), models.Comic.id.desc())
        .all()
    )


@app.get("/api/comics", response_model=schemas.ComicPageOut)
def get_comics(
    sort: Optional[str] = Query(
        "latest", description="Sorting criteria: 'latest' or 'popular'"
    ),
    page: int = Query(1, ge=1),
    genre: Optional[str] = Query(None, description="Filter by genre"),
    limit: int = Query(18, ge=1, le=100, description="Max items to return"),
    db: Session = Depends(get_db),
):
    query = db.query(models.Comic)
    if genre:
        query = query.filter(models.Comic.genre.ilike(f"%{genre}%"))
    if sort == "popular":
        query = query.order_by(models.Comic.views.desc(), models.Comic.id.desc())
    else:
        query = query.order_by(models.Comic.updated_at.desc(), models.Comic.id.desc())

    total = query.count()
    items = query.offset((page - 1) * limit).limit(limit).all()

    return {"items": items, "total": total, "page": page, "limit": limit}


@app.get("/api/comics/{comic_id}", response_model=schemas.ComicDetailOut)
def get_comic(comic_id: int, db: Session = Depends(get_db)):
    comic = db.query(models.Comic).filter(models.Comic.id == comic_id).first()
    if not comic:
        raise HTTPException(status_code=404, detail="Comic not found")

    comic.views += 1
    db.commit()
    db.refresh(comic)

    return comic


@app.get("/api/chapters/{chapter_id}", response_model=schemas.ChapterDetailOut)
def get_chapter(chapter_id: int, db: Session = Depends(get_db)):
    chapter = db.get(models.Chapter, chapter_id)
    if chapter is None:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return chapter
