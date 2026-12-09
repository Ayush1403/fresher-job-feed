import { useCallback, useEffect, useState } from "react";
import { fetchJobs } from "../lib/jobs.js";

export function useJobs(filters) {
  const [state, setState] = useState({ status: "loading", jobs: [] });
  const [attempt, setAttempt] = useState(0);
  const { city, q, all } = filters;

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, status: "loading" }));
    fetchJobs({ city, q, all }, controller.signal)
      .then((jobs) => setState({ status: "ready", jobs }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ status: "error", jobs: [] });
      });
    return () => controller.abort();
  }, [city, q, all, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}

export function useCityCounts(all) {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetchJobs({ all }, controller.signal)
      .then((jobs) => {
        const next = {};
        for (const j of jobs) next[j.city] = (next[j.city] || 0) + 1;
        setCounts(next);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [all]);

  return counts;
}
