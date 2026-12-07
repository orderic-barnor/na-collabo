"use client";

import { useState } from "react";
import { logoutAction } from "../actions";
import { forgetKeptPages } from "./Offline";

/** La session dure 90 jours : on ne se déconnecte pas d'un simple tap accidentel. */
export function LogoutButton() {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <p className="logout">
        <button type="button" className="link-button" onClick={() => setAsking(true)}>
          Se déconnecter
        </button>
      </p>
    );
  }
  return (
    <form action={logoutAction} onSubmit={forgetKeptPages} className="logout logout-confirm" role="group" aria-label="Confirmer la déconnexion">
      <p>Tu devras entrer à nouveau le code d'accès d'Orderic pour revenir.</p>
      <p className="actions">
        <button type="submit" className="btn-quiet" autoFocus>
          Me déconnecter
        </button>
        <button type="button" className="link-button" onClick={() => setAsking(false)}>
          Rester ici
        </button>
      </p>
    </form>
  );
}
