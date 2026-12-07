export default function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <p className="meta">Un instant, on ouvre la tâche…</p>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-block" />
    </div>
  );
}
