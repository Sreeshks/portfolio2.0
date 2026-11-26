from __future__ import annotations

from sqlalchemy import select

from app.auth import hash_password
from app.database import Base, SessionLocal, engine, settings
from app.models import AdminUser, Experience, Profile, Project, Skill


def run_seed() -> None:
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        # 1. Admin User from .env
        existing_admin = db.scalar(
            select(AdminUser).where(AdminUser.username == settings.ADMIN_USERNAME)
        )
        if existing_admin is None:
            admin = AdminUser(
                username=settings.ADMIN_USERNAME,
                hashed_password=hash_password(settings.ADMIN_PASSWORD),
            )
            db.add(admin)
            print(f"Created admin user: {settings.ADMIN_USERNAME}")
        else:
            print(f"Admin user '{settings.ADMIN_USERNAME}' already exists.")

        # 2. Single-row Profile
        existing_profile = db.scalar(select(Profile).where(Profile.id == 1))
        if existing_profile is None:
            profile = Profile(
                id=1,
                name="[YOUR NAME]",
                role="[YOUR ROLE]",
                tagline="[YOUR TAGLINE]",
                about="[SHORT BIO]",
                email="[EMAIL]",
                phone="",
                location="[CITY]",
                resume_url="",
                avatar_url="",
                logo_url="",
                github="https://github.com/",
                linkedin="https://linkedin.com/in/",
                instagram="",
                twitter="",
            )
            db.add(profile)
            print("Created initial Profile row.")
        else:
            print("Profile row already exists.")

        # 3. Sample Skills (only if empty)
        if db.scalar(select(Skill.id).limit(1)) is None:
            db.add_all(
                [
                    Skill(name="TypeScript", category="Frontend", level=92, order=0),
                    Skill(name="Next.js", category="Frontend", level=90, order=1),
                    Skill(name="Python / FastAPI", category="Backend", level=88, order=2),
                    Skill(name="PostgreSQL", category="Backend", level=84, order=3),
                    Skill(name="Docker & CI/CD", category="DevOps", level=80, order=4),
                ]
            )
            print("Seeded sample skills.")

        # 4. Sample Projects (only if empty)
        if db.scalar(select(Project.id).limit(1)) is None:
            db.add_all(
                [
                    Project(
                        title="Silverline Portfolio Platform",
                        description="Full-stack portfolio & CMS powered by FastAPI, SQLAlchemy 2.0, and Next.js 14 with glassmorphism UI.",
                        tech_stack=["Next.js", "TypeScript", "FastAPI", "Tailwind CSS"],
                        image_url="",
                        live_url="https://example.com",
                        github_url="https://github.com",
                        featured=True,
                        order=0,
                    ),
                    Project(
                        title="Realtime Analytics Engine",
                        description="High-throughput event ingestion and dashboarding pipeline with sub-second query latency.",
                        tech_stack=["Python", "PostgreSQL", "Redis", "React"],
                        image_url="",
                        live_url="https://example.com",
                        github_url="https://github.com",
                        featured=False,
                        order=1,
                    ),
                ]
            )
            print("Seeded sample projects.")

        # 5. Sample Experience (only if empty)
        if db.scalar(select(Experience.id).limit(1)) is None:
            db.add_all(
                [
                    Experience(
                        company="Acme Studio",
                        role="Senior Full-Stack Engineer",
                        start_date="2023",
                        end_date="Present",
                        description="Architected modern web applications, APIs, and design systems.",
                        order=0,
                    ),
                ]
            )
            print("Seeded sample experience.")

        db.commit()
    print("Database seed complete.")


if __name__ == "__main__":
    run_seed()
