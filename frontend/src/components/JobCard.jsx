import { formatPosted, isFresher } from "../lib/jobs.js";

export default function JobCard({ job }) {
  return (
    <li>
      <a className="job" href={job.url} target="_blank" rel="noopener noreferrer">
        <h2>{job.title}</h2>
        <p className="meta">
          {job.company} · {job.city}
        </p>
        <div className="tags">
          <span className={isFresher(job.experience) ? "tag exp" : "tag senior"}>{job.experience}</span>
          <time className="date" dateTime={job.posted_on}>
            {formatPosted(job.posted_on)}
          </time>
        </div>
      </a>
    </li>
  );
}
