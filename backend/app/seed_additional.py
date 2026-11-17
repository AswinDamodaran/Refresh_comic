"""Add the supplemental comic dataset without duplicating existing titles.

Run from the backend directory with:
    python -m app.seed_additional

Add new entries to COMICS below before running the command again.
"""

from datetime import datetime, timedelta, timezone

from app import models
from app.database import Base, SessionLocal, engine


PAGE_IMAGES = [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop",
]

COMICS = [
    {
        "title": "The Last Star Cartographer",
        "description": "An apprentice mapmaker discovers that the stars are moving to hide a path to a vanished civilization.",
        "genre": "Fantasy, Adventure, Mystery",
        "cover_image_url": "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&auto=format&fit=crop",
        "banner_image_url": "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600&auto=format&fit=crop",
        "days_ago": 1,
        "chapters": [
            {"number": 1, "title": "A Map with No North"},
            {"number": 2, "title": "The Quiet Observatory"},
        ],
    },
    {
        "title": "Beneath the Glass City",
        "description": "A rookie mechanic uncovers a hidden world below a city whose citizens have forgotten the sun.",
        "genre": "Sci-Fi, Mystery, Drama",
        "cover_image_url": "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600&auto=format&fit=crop",
        "banner_image_url": "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600&auto=format&fit=crop",
        "days_ago": 2,
        "chapters": [
            {"number": 1, "title": "The Broken Lift"},
            {"number": 2, "title": "Light from Below"},
        ],
    },
    {
        "title": "Tea House at the Edge of Time",
        "description": "Travelers from different eras meet at a quiet tea house run by a woman who remembers every guest.",
        "genre": "Fantasy, Slice of Life, Supernatural",
        "cover_image_url": "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&auto=format&fit=crop",
        "banner_image_url": "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&auto=format&fit=crop",
        "days_ago": 3,
        "chapters": [
            {"number": 1, "title": "The Guest in Blue"},
            {"number": 2, "title": "A Cup for Tomorrow"},
        ],
    },
    {
        "title": "Ironwood Rangers",
        "description": "A young ranger joins a frontier patrol protecting the last forest from machines that consume everything they touch.",
        "genre": "Action, Fantasy, Adventure",
        "cover_image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop",
        "banner_image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&auto=format&fit=crop",
        "days_ago": 4,
        "chapters": [
            {"number": 1, "title": "The Boundary Mark"},
            {"number": 2, "title": "Tracks in the Moss"},
        ],
    },
]


def seed_database() -> None:
    Base.metadata.create_all(bind=engine)
    added = 0
    skipped = 0

    with SessionLocal() as db:
        for item in COMICS:
            existing = db.query(models.Comic).filter_by(title=item["title"]).first()
            if existing:
                print(f"Skipping existing comic: {item['title']}")
                skipped += 1
                continue

            timestamp = datetime.now(timezone.utc) - timedelta(days=item["days_ago"])
            comic = models.Comic(
                title=item["title"],
                description=item["description"],
                genre=item["genre"],
                cover_image_url=item["cover_image_url"],
                banner_image_url=item["banner_image_url"],
                created_at=timestamp,
                updated_at=timestamp,
            )

            for chapter_data in item["chapters"]:
                chapter = models.Chapter(
                    chapter_number=chapter_data["number"],
                    title=chapter_data["title"],
                    created_at=timestamp,
                )
                chapter.pages = [
                    models.ChapterPage(page_number=index, image_url=url)
                    for index, url in enumerate(PAGE_IMAGES, start=1)
                ]
                comic.chapters.append(chapter)

            db.add(comic)
            try:
                db.commit()
                added += 1
                print(f"Added comic: {item['title']}")
            except Exception:
                db.rollback()
                raise

    print(f"Finished. Added {added} comics; skipped {skipped} existing comics.")


if __name__ == "__main__":
    seed_database()
