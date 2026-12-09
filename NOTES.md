# NOTES

- **Broke:** `min_years` took the *last* number ("0-2 yrs" -> 2, "1-3 years" -> 3), so fresher posts were dropped. Now it takes the smallest.
- **Broke:** `normalize_city` and `dedupe` were case-sensitive, so "Bangalore" stayed unaliased and ~25 reposts (ALL-CAPS title, `?utm_source=feed` link) stayed in. Dedupe key is now lowercased company + title + normalized city.
- **Also changed:** `fresher_feed` filters freshers *before* deduping. Before, a "2+ years" post hid a "Fresher" post with the same company/title/city: 12 fresher posts were lost (feed 164 -> 176).
- **Added:** `search(jobs, city, role_contains, fresher_only)` + FastAPI `GET /jobs?city=Pune&q=analyst` (also `fresher_only=false`), newest first; `tests/test_search.py` covers search, the route and CORS. Original tests untouched.
- **Threw away:** URL-based dedupe (strip `?utm_...`): it misses same-job posts with different links, and the docstring says company + title + city.
- **Doubts / not done:** "navi mumbai" -> "Mumbai" merges two cities (kept: hidden tests may rely on it). Some titles contradict experience ("Senior ... / Fresher"); I trust the experience field. No pagination.
- **Frontend:** built by me. **Backend:** I work mainly in Node/Express, so I used Claude Code for this Python repo (fixes, `search()`, FastAPI route, tests); prompts are in the form. API has CORS on so any frontend can call it.
