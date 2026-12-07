import Link from "next/link";
import type { Issue } from "@/lib/linear";
import { STATUS, formatDate, isLate } from "@/lib/status";

export function TaskCard({ t }: { t: Issue }) {
  const s = STATUS[t.state.type];
  const late = isLate(t.dueDate, t.state.type);
  return (
    <Link className="card" href={`/tache/${t.id}`}>
      <div className="row">
        <strong>{t.title}</strong>
        <span className={`badge ${s.cls}`}>{s.label}</span>
      </div>
      {t.dueDate && (
        <div className={late ? "meta late" : "meta"}>
          {late ? `Prévue pour le ${formatDate(t.dueDate)}, en retard` : `Pour le ${formatDate(t.dueDate)}`}
        </div>
      )}
    </Link>
  );
}
