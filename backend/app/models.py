from __future__ import annotations

from datetime import datetime, timezone
from typing import List, Optional

from sqlalchemy import JSON, Boolean, DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Profile(Base):
    __tablename__ = "profile"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    name: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    role: Mapped[str] = mapped_column(String(160), nullable=False, default="")
    tagline: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    about: Mapped[str] = mapped_column(Text, nullable=False, default="")
    email: Mapped[str] = mapped_column(String(200), nullable=False, default="")
    phone: Mapped[Optional[str]] = mapped_column(String(50), nullable=True, default="")
    location: Mapped[Optional[str]] = mapped_column(String(150), nullable=True, default="")
    resume_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    avatar_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    logo_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    github: Mapped[Optional[str]] = mapped_column(String(300), nullable=True, default="")
    linkedin: Mapped[Optional[str]] = mapped_column(String(300), nullable=True, default="")
    instagram: Mapped[Optional[str]] = mapped_column(String(300), nullable=True, default="")
    twitter: Mapped[Optional[str]] = mapped_column(String(300), nullable=True, default="")


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    tech_stack: Mapped[List[str]] = mapped_column(JSON, nullable=False, default=list)
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    live_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    github_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, default="")
    featured: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    is_hidden: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)


class Skill(Base):
    __tablename__ = "skills"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False, default="General")
    level: Mapped[int] = mapped_column(Integer, nullable=False, default=80)
    order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)


class Experience(Base):
    __tablename__ = "experience"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    company: Mapped[str] = mapped_column(String(200), nullable=False)
    role: Mapped[str] = mapped_column(String(200), nullable=False)
    start_date: Mapped[str] = mapped_column(String(60), nullable=False)
    end_date: Mapped[Optional[str]] = mapped_column(String(60), nullable=True, default="Present")
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)


class Message(Base):
    __tablename__ = "messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(150), nullable=False)
    email: Mapped[str] = mapped_column(String(200), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )
    is_read: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(100), unique=True, nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
