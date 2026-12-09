import re

from fastapi.testclient import TestClient

from api.index import app
from jobfeed.feed import load, search, fresher_feed, is_fresher

JOBS = load()


def test_search_city_alias_and_case():
    a = search(JOBS, city="bangalore")
    assert a and all(j["city"] == "Bengaluru" for j in a)
    assert a == search(JOBS, city=" BENGALURU ")


def test_search_role_case_insensitive_and_newest_first():
    r = search(JOBS, city="Pune", role_contains="ANALYST")
    assert all("analyst" in j["title"].lower() for j in r)
    dates = [j["posted_on"] for j in r]
    assert dates == sorted(dates, reverse=True)


def test_fresher_only_flag():
    assert all(is_fresher(j) for j in search(JOBS))
    assert len(search(JOBS, fresher_only=False)) > len(search(JOBS))


def test_no_filters_is_whole_fresher_feed():
    assert len(search(JOBS, city="", role_contains="  ")) == len(fresher_feed(JOBS))


def test_feed_has_no_tracking_reposts():
    urls = [j["url"].split("?")[0] for j in fresher_feed(JOBS)]
    assert len(urls) == len(set(urls))


def test_http_endpoint():
    c = TestClient(app)
    r = c.get("/jobs", params={"city": "Pune", "q": "analyst"})
    assert r.status_code == 200
    assert r.json() == search(JOBS, city="Pune", role_contains="analyst")
    assert c.get("/jobs", params={"city": "Nowhere"}).json() == []


def test_home_page_served():
    c = TestClient(app)
    r = c.get("/")
    assert r.status_code == 200 and '<div id="root">' in r.text
    for asset in re.findall(r'(?:src|href)="(/static/[^"]+)"', r.text):
        assert c.get(asset).status_code == 200
