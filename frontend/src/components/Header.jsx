import FoldMark from "./FoldMark.jsx";

export default function Header() {
  return (
    <header className="hero">
      <div className="wrap">
        <a className="brand" href="/" aria-label="Growthfern fresher jobs, home">
          <FoldMark fill="#E2F28F" />
          Growthfern
        </a>
        <h1>
          Your first job.
          <br />
          Built to grow.
        </h1>
        <p className="lede">Fresher-friendly roles (0–1 years) across India. Pick a city, search a role.</p>
      </div>
      <FoldMark className="fold-crop" />
    </header>
  );
}
