export default function StatusMessage({ title, children, actionLabel, onAction }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      <p>{children}</p>
      {actionLabel && (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
