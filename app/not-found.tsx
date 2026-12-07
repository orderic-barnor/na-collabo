import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <p>
        <Link href="/" className="back">
          ← Nos tâches
        </Link>
      </p>
    </>
  );
}
