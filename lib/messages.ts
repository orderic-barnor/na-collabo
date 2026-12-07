import { REQUESTER, type Comment } from "./linear";

/**
 * Dans Linear, tout est écrit avec la clé d'Orderic. Pour qu'Annette s'y retrouve :
 *  - la signature ajoutée aux demandes (utile à Orderic dans Linear) est retirée à l'affichage ;
 *  - les messages d'Annette sont reconnus à leur préfixe « **Annette :** » et attribués à « Toi ».
 */

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const SIGNATURE = new RegExp(`(^|\\n\\n)---\\n_Demandé par ${escape(REQUESTER)} via la mini-app\\._\\s*$`);
const PREFIX = new RegExp(`^\\*\\*${escape(REQUESTER)} ?:\\*\\*\\s*`);

/** Description telle qu'Annette l'a écrite, sans la signature technique. */
export function cleanDescription(description: string | null | undefined): string {
  return (description ?? "").replace(SIGNATURE, "").trim();
}

/** La description a-t-elle été écrite par Annette (demande déposée via l'app, donc signée) ? */
export function descriptionIsMine(description: string | null | undefined): boolean {
  return SIGNATURE.test(description ?? "");
}

export type Message = { id: string; fromMe: boolean; author: string; text: string; createdAt: string };

export function toMessage(c: Comment): Message {
  const fromMe = PREFIX.test(c.body);
  return {
    id: c.id,
    fromMe,
    // Un message sans préfixe vient d'Orderic (ou d'un collègue dans Linear) : on garde son prénom.
    author: fromMe ? "Toi" : (c.user?.name?.split(" ")[0] ?? "Orderic"),
    text: fromMe ? c.body.replace(PREFIX, "") : c.body,
    createdAt: c.createdAt,
  };
}
