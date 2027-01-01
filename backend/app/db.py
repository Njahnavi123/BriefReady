import os, uuid
from datetime import datetime, timezone
from dotenv import load_dotenv
from sqlalchemy import create_engine, Column, String, Text, DateTime, JSON
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()
url = os.getenv("DATABASE_URL", "sqlite:///./local.db")
if url.startswith("postgresql://"):
    url = url.replace("postgresql://", "postgresql+psycopg://", 1)
# prepare_threshold=None keeps psycopg compatible with Neon's pooled connection
args = {"prepare_threshold": None} if url.startswith("postgresql") else {"check_same_thread": False}
engine = create_engine(url, pool_pre_ping=True, connect_args=args)
SessionLocal = sessionmaker(engine, expire_on_commit=False)
Base = declarative_base()

class Project(Base):
    __tablename__ = "projects"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(String(64), index=True, nullable=False)
    name = Column(String(120), nullable=False)
    client = Column(String(120), default="")
    deadline = Column(String(10), default="")
    request_text = Column(Text, nullable=False)   # original wording, never changed
    replies = Column(JSON, default=list)
    analysis = Column(JSON, nullable=False)
    brief = Column(JSON, nullable=False)
    edited = Column(JSON, default=list)           # brief fields changed by the user
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc),
                        onupdate=lambda: datetime.now(timezone.utc))
