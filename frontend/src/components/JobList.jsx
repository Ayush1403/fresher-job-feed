import JobCard from "./JobCard.jsx";
import StatusMessage from "./StatusMessage.jsx";

export default function JobList({ status, jobs, filters, onRetry, onReset }) {
  if (status === "loading") {
    return (
      <ul aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <li key={i} className="skeleton" />
        ))}
      </ul>
    );
  }

  if (status === "error") {
    return (
      <StatusMessage title="Couldn’t load jobs" actionLabel="Retry" onAction={onRetry}>
        Check your connection and try again.
      </StatusMessage>
    );
  }

  if (!jobs.length) {
    const where = filters.city ? ` in ${filters.city}` : "";
    return (
      <StatusMessage title="No matches yet" actionLabel="Clear filters" onAction={onReset}>
        {filters.q
          ? `Nothing for “${filters.q}”${where}. Try a shorter word or another city.`
          : `No posts${where} right now.`}
      </StatusMessage>
    );
  }

  return (
    <ul>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </ul>
  );
}
