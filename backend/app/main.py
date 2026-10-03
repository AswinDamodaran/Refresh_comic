from fastapi import Depends, FastAPI, HTTPException
from app import models, schemas
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.database import engine, Base, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Comic Reader")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_headers=["*"],
    allow_methods=["*"],
)


@app.get("/api/comics", response_model=list[schemas.ComicBaseOut])
def get_comics(db: Session = Depends(get_db)):
    return db.query(models.Comic).order_by(models.Comic.updated_at.desc()).all()

@app.post("/api/addcomics")


@app.get("/api/comics/{comic_id}", response_model=schemas.ComicDetailOut)
def get_comic(comic_id: int, db: Session = Depends(get_db)):
    comic = db.get(models.Comic, comic_id)
    if comic is None:
        raise HTTPException(status_code=404, detail="Comic not found")
    return comic


@app.get("/api/chapters/{chapter_id}", response_model=schemas.ChapterDetailOut)
def get_chapter(chapter_id: int, db: Session = Depends(get_db)):
    chapter = db.get(models.Chapter, chapter_id)
    if chapter is None:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return chapter
