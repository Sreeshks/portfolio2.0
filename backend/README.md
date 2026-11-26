# Portfolio Backend (FastAPI)

Production-ready REST API for a personal portfolio and admin console, built with **FastAPI**, **SQLAlchemy 2.0**, **Pydantic v2**, **JWT auth** (`python-jose` + `passlib[bcrypt]`), and **SQLite** (drop-in switch to PostgreSQL via `DATABASE_URL`).

## Setup & Run

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
python seed.py
uvicorn app.main:app --reload --port 8000
```

- API Base: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Environment Variables (`.env`)

- `SECRET_KEY` — JWT signing secret
- `ALGORITHM` — `HS256`
- `ACCESS_TOKEN_EXPIRE_MINUTES` — Token lifetime in minutes
- `DATABASE_URL` — `sqlite:///./portfolio.db` (or `postgresql+psycopg2://user:pass@host/db`)
- `ADMIN_USERNAME` — Seeded admin username
- `ADMIN_PASSWORD` — Seeded admin password
