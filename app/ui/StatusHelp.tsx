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
        <div>
          <dt>
            <span className="badge new">Nouveau</span>
          </dt>
          <dd>
            Orderic a avancé ou t'a répondu depuis ta dernière visite. La pastille disparaît quand tu ouvres la
            tâche, quand tu lui réponds, ou avec {"\u00ab\u00a0"}Tout marquer comme vu{"\u00a0\u00bb"}.
          </dd>
        </div>
      </dl>
    </details>
  );
}
