from pathlib import Path

from fastapi import FastAPI, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from jobfeed.feed import load, search

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "jobs.json"
WEB = ROOT / "web"
JOBS = load(str(DATA))

app = FastAPI(title="Fresher job feed")


app.mount("/static", StaticFiles(directory=WEB), name="static")


@app.get("/", include_in_schema=False)
def home():
    return FileResponse(WEB / "index.html")


@app.get("/jobs")
def jobs(
    city: str | None = None,
    q: str | None = Query(None, description="text the job title must contain"),
    fresher_only: bool = True,
):
    return search(JOBS, city=city, role_contains=q, fresher_only=fresher_only)
