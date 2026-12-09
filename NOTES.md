# NOTES

- **Broke:** `min_years` took the *last* number ("0-2 yrs" -> 2, "1-3 years" -> 3), so fresher posts were dropped. Now it takes the smallest.
- **Broke:** `normalize_city` and `dedupe` were case-sensitive, so "Bangalore" stayed unaliased and ~25 reposts (ALL-CAPS title, `?utm_source=feed` link) stayed in. Dedupe key is now lowercased company + title + normalized city.
- **Also changed:** `fresher_feed` filters freshers *before* deduping. Before, a "2+ years" post hid a "Fresher" post with the same company/title/city: 12 fresher posts were lost (feed 164 -> 176).
- **Added:** `search(jobs, city, role_contains, fresher_only)` + FastAPI `GET /jobs?city=Pune&q=analyst` (also `fresher_only=false`), newest first; `tests/test_search.py` covers search, the route and the page. Original tests untouched.
- **Bonus page:** `/` is a mobile-first React + Vite page (source in `frontend/`, build in `web/`, my Growthfern brand theme) that calls `/jobs`: search box, city chips, "show all levels", filters kept in the URL.
- **Threw away:** URL-based dedupe (strip `?utm_...`): it misses same-job posts with different links, and the docstring says company + title + city.
- **Doubts / not done:** "navi mumbai" -> "Mumbai" merges two cities (kept: hidden tests may rely on it). Some titles contradict experience ("Senior ... / Fresher"); I trust the experience field. No pagination.
- **AI use:** I work mainly in Node/Express, so I used Claude Code to write this Python repo and the page. I chose the backend track and the page's theme (my Growthfern brand); prompts are in the form.
