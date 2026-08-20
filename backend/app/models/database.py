from sqlalchemy import create_engine, Column, Integer, String, Float, Text, DateTime, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime

from ..config import DATABASE_URL

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Manuscript(Base):
    __tablename__ = "manuscripts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    collection_source = Column(String, default="Unknown")
    script = Column(String, default="odia")
    date_period = Column(String, default="")
    description = Column(Text, default="")
    original_image_path = Column(String, nullable=False)
    enhanced_image_path = Column(String, default="")
    status = Column(String, default="uploaded")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    suggestions = relationship("Suggestion", back_populates="manuscript")
    edits = relationship("Edit", back_populates="manuscript")
    versions = relationship("Version", back_populates="manuscript")


class Suggestion(Base):
    __tablename__ = "suggestions"

    id = Column(Integer, primary_key=True, index=True)
    manuscript_id = Column(Integer, ForeignKey("manuscripts.id"))
    line_number = Column(Integer)
    character_position = Column(Integer)
    original_char = Column(String, default="")
    candidate_text = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    source = Column(String, default="language_model")
    corpus_reference = Column(Text, default="")
    image_patch_path = Column(String, default="")
    status = Column(String, default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)

    manuscript = relationship("Manuscript", back_populates="suggestions")
    edits = relationship("Edit", back_populates="suggestion")


class Edit(Base):
    __tablename__ = "edits"

    id = Column(Integer, primary_key=True, index=True)
    suggestion_id = Column(Integer, ForeignKey("suggestions.id"), nullable=True)
    manuscript_id = Column(Integer, ForeignKey("manuscripts.id"))
    action = Column(String, nullable=False)
    previous_value = Column(String, default="")
    final_value = Column(String, default="")
    reviewer_name = Column(String, default="Scholar")
    comment = Column(Text, default="")
    timestamp = Column(DateTime, default=datetime.utcnow)

    suggestion = relationship("Suggestion", back_populates="edits")
    manuscript = relationship("Manuscript", back_populates="edits")


class Version(Base):
    __tablename__ = "versions"

    id = Column(Integer, primary_key=True, index=True)
    manuscript_id = Column(Integer, ForeignKey("manuscripts.id"))
    version_number = Column(Integer)
    transcription_snapshot = Column(Text, default="")
    image_path = Column(String, default="")
    created_by = Column(String, default="system")
    created_at = Column(DateTime, default=datetime.utcnow)

    manuscript = relationship("Manuscript", back_populates="versions")


def init_db():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
