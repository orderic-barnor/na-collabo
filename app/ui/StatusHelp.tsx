import { STATUS } from "@/lib/status";

const ORDER = ["triage", "backlog", "started", "completed", "canceled"] as const;

/** Les statuts expliqués en une phrase chacun, sans quitter la liste. */
export function StatusHelp() {
  return (
    <details className="status-help">
      <summary>Ce que veulent dire les statuts</summary>
      <dl>
        {ORDER.map((k) => (
          <div key={k}>
            <dt>
              <span className={`badge ${STATUS[k].cls}`}>{STATUS[k].label}</span>
            </dt>
            <dd>{STATUS[k].explain}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
