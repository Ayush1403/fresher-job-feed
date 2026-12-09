"""Tiny job feed for freshers. Read data/jobs.json, clean it, and filter it."""
import json, re

CITY_ALIASES = {"bangalore": "Bengaluru", "gurgaon": "Gurugram", "delhi": "New Delhi", "navi mumbai": "Mumbai"}

def load(path="data/jobs.json"):
    with open(path, encoding="utf-8") as f:
        return json.load(f)

def normalize_city(city):
    c = " ".join((city or "").split())
    return CITY_ALIASES.get(c.lower(), c.title())

def min_years(experience):
    """Smallest number of years a post accepts. 'Fresher'/'Internship' = 0."""
    e = (experience or "").lower()
    if "fresher" in e or "intern" in e:
        return 0
    nums = re.findall(r"\d+", e)
    return min(int(n) for n in nums) if nums else None

def is_fresher(job):
    """A post is for freshers if it accepts 0 or 1 years."""
    y = min_years(job.get("experience"))
    return y is not None and y <= 1

def _key(job):
    norm = lambda s: " ".join((s or "").split()).lower()
    return (norm(job.get("company")), norm(job.get("title")), normalize_city(job.get("city")).lower())

def dedupe(jobs):
    """Remove the same post listed twice (same company + title + city).

    Case, extra spaces and city spellings ("bangalore" / "Bengaluru") are ignored,
    so a repost with a ?utm_source=... link and an ALL-CAPS title counts as the same post.
    The first one seen is kept.
    """
    seen, out = set(), []
    for j in jobs:
        k = _key(j)
        if k not in seen:
            seen.add(k)
            out.append(j)
    return out

def fresher_feed(jobs):
    # Filter first, then dedupe: otherwise a "2+ years" post can hide a
    # "Fresher" post with the same company + title + city (12 posts in data/jobs.json).
    return [dict(j, city=normalize_city(j["city"])) for j in dedupe([j for j in jobs if is_fresher(j)])]

def search(jobs, city=None, role_contains=None, fresher_only=True):
    """Filter the feed by city and by text in the title. Newest first.

    city: matched after normalizing, so "bangalore", "Bengaluru" and " BENGALURU " are the same.
    role_contains: case-insensitive substring of the title. Empty/None means no filter.
    fresher_only: True uses fresher_feed(); False keeps every post (still deduped, city cleaned).
    """
    if fresher_only:
        pool = fresher_feed(jobs)
    else:
        pool = [dict(j, city=normalize_city(j["city"])) for j in dedupe(jobs)]
    if city and city.strip():
        want = normalize_city(city).lower()
        pool = [j for j in pool if j["city"].lower() == want]
    if role_contains and role_contains.strip():
        q = " ".join(role_contains.split()).lower()
        pool = [j for j in pool if q in " ".join(j["title"].split()).lower()]
    # ISO dates sort as strings; sorted() is stable, so ties keep file order.
    return sorted(pool, key=lambda j: j.get("posted_on") or "", reverse=True)
