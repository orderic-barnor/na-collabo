/** Affiché pendant que la page interroge Linear (souvent 1 à 3 secondes en 4G). */
export default function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <p className="meta">Un instant, on regarde où en sont les tâches…</p>
      <div className="skeleton" />
      <div className="skeleton" />
      <div className="skeleton" />
    </div>
  );
}
