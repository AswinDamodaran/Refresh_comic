import os
from pathlib import Path

from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv


# Load the backend configuration explicitly. A stale app/.env can otherwise
# shadow backend/.env when this module is imported from a script.
load_dotenv(Path(__file__).resolve().parents[1] / ".env")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./comic_reader.db")

engine_options = {"connect_args": {"check_same_thread": False}} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, **engine_options)
SessionLocal = sessionmaker(autoflush=False, autocommit=False, bind=engine)
Base = declarative_base()


def ensure_schema():
    """Create missing tables and apply small, safe SQLite schema updates."""
    Base.metadata.create_all(bind=engine)

    # create_all() does not add columns to tables that already exist.
    if engine.dialect.name == "sqlite":
        columns = {column["name"] for column in inspect(engine).get_columns("comics")}
        if "views" not in columns:
            with engine.begin() as connection:
                connection.execute(
                    text("ALTER TABLE comics ADD COLUMN views INTEGER NOT NULL DEFAULT 0")
                )

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
