from app import models
from app.database import Base, SessionLocal, engine


SAMPLE_SCORES = (4.2, 4.4, 4.6, 4.1, 4.3, 4.5, 4.0, 4.7)


def seed_rating_samples() -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        comics = db.query(models.Comic).order_by(models.Comic.id).all()
        added = 0
        for index, comic in enumerate(comics):
            sample = db.query(models.ComicRatingSample).filter_by(comic_id=comic.id).first()
            if sample:
                continue
            db.add(
                models.ComicRatingSample(
                    comic_id=comic.id,
                    average=SAMPLE_SCORES[index % len(SAMPLE_SCORES)],
                    count=1,
                )
            )
            added += 1
        db.commit()
    print(f"Added sample ratings for {added} comics.")


if __name__ == "__main__":
    seed_rating_samples()
