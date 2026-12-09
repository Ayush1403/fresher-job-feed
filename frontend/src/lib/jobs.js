export function isFresher(experience) {
  const e = (experience || "").toLowerCase();
  if (e.includes("fresher") || e.includes("intern")) return true;
  const nums = e.match(/\d+/g);
  return !!nums && Math.min(...nums.map(Number)) <= 1;
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });

export function formatPosted(isoDate) {
  return "Posted " + dateFormat.format(new Date(isoDate + "T00:00:00"));
}

export function buildQuery({ city, q, all }) {
  const p = new URLSearchParams();
  if (city) p.set("city", city);
  if (q) p.set("q", q);
  if (all) p.set("fresher_only", "false");
  return p.toString();
}

export function readQuery(search) {
  const p = new URLSearchParams(search);
  return {
    city: p.get("city") || "",
    q: p.get("q") || "",
    all: p.get("fresher_only") === "false",
  };
}

export async function fetchJobs(filters, signal) {
  const qs = buildQuery(filters);
  const res = await fetch("/jobs" + (qs ? "?" + qs : ""), { signal });
  if (!res.ok) throw new Error("Request failed: " + res.status);
  return res.json();
}
