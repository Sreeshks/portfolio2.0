from __future__ import annotations

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# ---------- Auth ----------
class LoginRequest(BaseModel):
    username: str = Field(..., min_length=1, max_length=100)
    password: str = Field(..., min_length=1, max_length=200)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AdminUserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str


# ---------- Profile ----------
class ProfileBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    role: str = Field(..., min_length=1, max_length=160)
    tagline: str = Field(default="", max_length=300)
    about: str = Field(default="")
    email: str = Field(default="", max_length=200)
    phone: Optional[str] = Field(default="", max_length=50)
    location: Optional[str] = Field(default="", max_length=150)
    resume_url: Optional[str] = Field(default="", max_length=500)
    avatar_url: Optional[str] = Field(default="", max_length=500)
    logo_url: Optional[str] = Field(default="", max_length=500)
    github: Optional[str] = Field(default="", max_length=300)
    linkedin: Optional[str] = Field(default="", max_length=300)
    instagram: Optional[str] = Field(default="", max_length=300)
    twitter: Optional[str] = Field(default="", max_length=300)


class ProfileUpdate(ProfileBase):
    pass


class ProfileOut(ProfileBase):
    model_config = ConfigDict(from_attributes=True)

    id: int


# ---------- Project ----------
class ProjectBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    tech_stack: List[str] = Field(default_factory=list)
    image_url: Optional[str] = Field(default="", max_length=500)
    live_url: Optional[str] = Field(default="", max_length=500)
    github_url: Optional[str] = Field(default="", max_length=500)
    featured: bool = False
    is_hidden: bool = False
    order: int = 0


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, min_length=1)
    tech_stack: Optional[List[str]] = None
    image_url: Optional[str] = Field(default=None, max_length=500)
    live_url: Optional[str] = Field(default=None, max_length=500)
    github_url: Optional[str] = Field(default=None, max_length=500)
    featured: Optional[bool] = None
    is_hidden: Optional[bool] = None
    order: Optional[int] = None


class ProjectReorderItem(BaseModel):
    id: int
    order: int


class ProjectOut(ProjectBase):
    model_config = ConfigDict(from_attributes=True)

    id: int


# ---------- Skill ----------
class SkillBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    category: str = Field(default="General", min_length=1, max_length=100)
    level: int = Field(default=80, ge=0, le=100)
    order: int = 0


class SkillCreate(SkillBase):
    pass


class SkillUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1, max_length=120)
    category: Optional[str] = Field(default=None, min_length=1, max_length=100)
    level: Optional[int] = Field(default=None, ge=0, le=100)
    order: Optional[int] = None


class SkillOut(SkillBase):
    model_config = ConfigDict(from_attributes=True)

    id: int


# ---------- Experience ----------
class ExperienceBase(BaseModel):
    company: str = Field(..., min_length=1, max_length=200)
    role: str = Field(..., min_length=1, max_length=200)
    start_date: str = Field(..., min_length=1, max_length=60)
    end_date: Optional[str] = Field(default="Present", max_length=60)
    description: str = Field(default="")
    order: int = 0


class ExperienceCreate(ExperienceBase):
    pass


class ExperienceUpdate(BaseModel):
    company: Optional[str] = Field(default=None, min_length=1, max_length=200)
    role: Optional[str] = Field(default=None, min_length=1, max_length=200)
    start_date: Optional[str] = Field(default=None, min_length=1, max_length=60)
    end_date: Optional[str] = Field(default=None, max_length=60)
    description: Optional[str] = None
    order: Optional[int] = None


class ExperienceOut(ExperienceBase):
    model_config = ConfigDict(from_attributes=True)

    id: int


# ---------- Message ----------
class MessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=5000)


class MessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    message: str
    created_at: datetime
    is_read: bool


# ---------- Upload ----------
class UploadOut(BaseModel):
    url: str
    filename: str
    content_type: str
