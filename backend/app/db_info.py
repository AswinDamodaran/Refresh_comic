"""Report the configured database and verify that it is reachable."""

from sqlalchemy import text

from app.database import engine


def main() -> None:
    dialect = engine.dialect.name
    if dialect == "postgresql":
        database_type = "PostgreSQL"
    elif dialect == "sqlite":
        database_type = "SQLite"
    else:
        database_type = dialect

    print(f"Configured database: {database_type}")

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        print("Connection: successful")
    except Exception as exc:
        print(f"Connection: failed ({type(exc).__name__}: {exc})")
        raise SystemExit(1) from exc


if __name__ == "__main__":
    main()
