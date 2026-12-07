import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Page introuvable</h1>
      <p>On ne trouve rien à cette adresse. Le lien est peut-être incomplet ou ancien.</p>
      <p>
        <Link href="/" className="back">
          ← Revenir à nos tâches
        </Link>
      </p>
    </>
  );
}
