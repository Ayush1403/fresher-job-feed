# job-feed-starter (practice repo for a hiring task)

A small Python job feed. `jobfeed/feed.py` cleans `data/jobs.json` (325 fictional posts) into a fresher-only feed and searches it.

## Run

```bash
pip install -r requirements-dev.txt
pytest -q                      # 9 tests
uvicorn api.index:app --reload # page: http://127.0.0.1:8000/  API: /jobs?city=Pune&q=analyst
```

## API

`GET /jobs` returns a JSON list, newest first.

| param | meaning |
|---|---|
| `city` | city name; aliases and case are ignored (`bangalore` = `Bengaluru`) |
| `q` | text the job title must contain (case-insensitive) |
| `fresher_only` | `true` (default) for 0–1 year posts only, `false` for all |

## Page (React)

`/` serves the React app built into `web/`. It is a mobile-first fresher feed with a search box and city filter, styled in the Growthfern theme, and it calls `/jobs`, so the page and API deploy together.

```bash
cd frontend
npm install
npm run dev     # http://localhost:5173, proxies /jobs to the API on :8010
npm run build   # writes the production build to ../web
```

See `NOTES.md` for what broke and what changed, and `ISSUE.md` for the original task.
