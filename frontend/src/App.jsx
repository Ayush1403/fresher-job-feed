import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import SearchBox from "./components/SearchBox.jsx";
import CityChips from "./components/CityChips.jsx";
import JobList from "./components/JobList.jsx";
import { useDebounced } from "./hooks/useDebounced.js";
import { useCityCounts, useJobs } from "./hooks/useJobs.js";
import { buildQuery, readQuery } from "./lib/jobs.js";

export default function App() {
  const initial = readQuery(window.location.search);
  const [city, setCity] = useState(initial.city);
  const [query, setQuery] = useState(initial.q);
  const [all, setAll] = useState(initial.all);

  const q = useDebounced(query.trim());
  const { status, jobs, retry } = useJobs({ city, q, all });
  const cityCounts = useCityCounts(all);

  useEffect(() => {
    if (status === "ready" && city && jobs.length && jobs[0].city !== city) setCity(jobs[0].city);
  }, [status, jobs, city]);

  useEffect(() => {
    const qs = buildQuery({ city, q, all });
    window.history.replaceState(null, "", qs ? "?" + qs : window.location.pathname);
  }, [city, q, all]);

  const resetFilters = () => {
    setCity("");
    setQuery("");
  };

  const label = all ? "jobs" : "fresher jobs";
  const count = jobs.length === 1 ? label.replace(/s$/, "") : label;

  return (
    <>
      <Header />

      <section className="filters" aria-label="Filters">
        <div className="wrap">
          <SearchBox value={query} onChange={setQuery} />
          <CityChips counts={cityCounts} selected={city} onSelect={setCity} />
          <div className="row">
            <span aria-live="polite">
              {status === "ready" ? (
                <>
                  <strong>{jobs.length}</strong> {count}
                  {city && ` in ${city}`}
                </>
              ) : status === "loading" ? (
                "Loading…"
              ) : null}
            </span>
            <label className="toggle">
              <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
              Show all levels
            </label>
          </div>
        </div>
      </section>

      <main>
        <div className="wrap">
          <JobList status={status} jobs={jobs} filters={{ city, q }} onRetry={retry} onReset={resetFilters} />
        </div>
      </main>

      <footer>
        <div className="wrap">
          <span>Data: 325 fictional posts, cleaned and deduped.</span>
          <span>
            API: <code>{"GET /jobs?city=Pune&q=analyst"}</code>
          </span>
        </div>
      </footer>
    </>
  );
}
