import type { Metadata } from "next";
import { safeNext } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Connexion · na collabo" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <>
      <h1>Nos tâches</h1>
      <p className="lead">Entre le code d'accès qu'Orderic t'a donné. Tu n'auras pas à le retaper avant plusieurs mois sur cet appareil.</p>
      <div className="panel">
        <LoginForm next={safeNext(next)} />
      </div>
    </>
  );
}
