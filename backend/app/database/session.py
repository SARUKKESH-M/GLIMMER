from typing import Generator
from sqlalchemy.orm import sessionmaker
from app.database.database import engine

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db() -> Generator:
    """Dependency injection generator for FastAPI route database sessions."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
