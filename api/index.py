"""GET /jobs?city=Pune&q=analyst  ->  JSON list, newest first.

Run locally:  uvicorn api.index:app --reload
"""
from pathlib import Path

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from jobfeed.feed import load, search

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "jobs.json"
JOBS = load(str(DATA))  # 325 posts, small enough to keep in memory

app = FastAPI(title="Fresher job feed")


# Read-only public data, so any frontend (any domain) may call it.
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["GET"])


@app.get("/")
def home():
    return {"try": "/jobs?city=Pune&q=analyst", "params": ["city", "q", "fresher_only (default true)"]}


@app.get("/jobs")
def jobs(
    city: str | None = None,
    q: str | None = Query(None, description="text the job title must contain"),
    fresher_only: bool = True,
):
    return search(JOBS, city=city, role_contains=q, fresher_only=fresher_only)
