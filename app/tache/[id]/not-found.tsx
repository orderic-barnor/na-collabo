import Link from "next/link";

export default function TaskNotFound() {
  return (
    <>
      <h1>Tâche introuvable</h1>
      <p>Cette tâche n'existe plus, ou elle n'est pas partagée avec toi.</p>
      <p>
        <Link href="/" className="back">
          ← Nos tâches
        </Link>
      </p>
    </>
  );
}
