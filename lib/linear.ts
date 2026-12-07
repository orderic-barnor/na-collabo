import "server-only"; // empêche d'importer ce fichier (et donc la clé) côté navigateur
import { cache } from "react";

/**
 * Petit client GraphQL pour Linear.
 * Toute la logique "qu'est-ce qu'Annette a le droit de voir/faire" est ici, côté serveur.
 */

const API = "https://api.linear.app/graphql";
const SHARED_LABEL = process.env.SHARED_PROJECT_LABEL ?? "Partagé Annette";
const CREATED_BY_LABEL = process.env.CREATED_BY_LABEL ?? "Via Annette";
export const REQUESTER = process.env.REQUESTER_NAME ?? "Annette";

/** Erreur Linear typée : permet de distinguer « introuvable » d'une vraie panne. */
export class LinearError extends Error {
  constructor(message: string, readonly notFound = false) {
    super(message);
    this.name = "LinearError";
  }
}

async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.LINEAR_API_KEY!, // clé personnelle : pas de "Bearer"
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store", // toujours l'état réel de Linear
      signal: AbortSignal.timeout(15_000), // ne jamais laisser Annette attendre indéfiniment
    });
  } catch (e) {
    throw new LinearError("Linear injoignable: " + (e instanceof Error ? e.message : String(e)));
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.errors) {
    const errors: { message: string; extensions?: { code?: string; type?: string } }[] = json?.errors ?? [];
    const notFound = errors.some(
      (e) => /not found|could not find/i.test(e.message) || e.extensions?.code === "INPUT_ERROR"
    );
    throw new LinearError("Linear: " + (errors.map((e) => e.message).join(", ") || res.status), notFound);
  }
  return json.data as T;
}

/** Signature ajoutée par l'app aux demandes d'Annette (voir createIssue). */
const signedByRequester = (description: string | null | undefined) =>
  (description ?? "").includes(`_Demandé par ${REQUESTER} via la mini-app._`);

/* ---------- Types ---------- */

export type Project = { id: string; name: string; teamId: string };
export type StateType = "triage" | "backlog" | "unstarted" | "started" | "completed" | "canceled";
export type Issue = {
  id: string;
  identifier: string;
  title: string;
  description?: string | null;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  state: { name: string; type: StateType };
  project: { id: string; name: string } | null;
  /** Dates des changements de statut (faits par Orderic dans Linear). */
  triagedAt?: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
  canceledAt?: string | null;
  /** Les derniers messages de la tâche, quel que soit leur âge (pour l'attente de réponse). */
  latestComments?: Comment[];
  /** Déposée par Annette via l'app (label « Via Annette ») ; sinon, ajoutée par Orderic. */
  viaRequester?: boolean;
};
export type Comment = { id: string; body: string; createdAt: string; user: { name: string } | null };

/* ---------- Lecture ---------- */

/**
 * Les "types de tâches" = les projets Linear qui portent le label SHARED_LABEL.
 * Ajouter un type = créer un projet dans Linear + lui mettre le label. Zéro code.
 */
export const getSharedProjects = cache(async function getSharedProjects(): Promise<Project[]> {
  type R = {
    projects: {
      nodes: { id: string; name: string; labels: { nodes: { name: string }[] }; teams: { nodes: { id: string }[] } }[];
    };
  };
  const d = await gql<R>(`
    query {
      projects(first: 100) {
        nodes { id name labels { nodes { name } } teams { nodes { id } } }
      }
    }`);
  return d.projects.nodes
    .filter((p) => p.labels.nodes.some((l) => l.name === SHARED_LABEL))
    .map((p) => ({ id: p.id, name: p.name, teamId: p.teams.nodes[0]?.id }))
    .sort((a, b) => a.name.localeCompare(b.name));
});

export async function getIssues(projectIds: string[]): Promise<Issue[]> {
  if (projectIds.length === 0) return [];
  type Node = Issue & { latest: { nodes: Comment[] }; labels: { nodes: { name: string }[] } };
  const d = await gql<{ issues: { nodes: Node[] } }>(
    `query ($ids: [ID!]) {
      issues(first: 250, orderBy: updatedAt, filter: { project: { id: { in: $ids } } }) {
        nodes {
          id identifier title description dueDate createdAt updatedAt state { name type } project { id name }
          triagedAt startedAt completedAt canceledAt
          labels { nodes { name } }
          latest: comments(first: 3, orderBy: createdAt) { nodes { id body createdAt user { name } } }
        }
      }
    }`,
    { ids: projectIds }
  );
  return d.issues.nodes.map(({ latest, labels, ...issue }) => ({
    ...issue,
    // Trié ici : on ne dépend pas de l'ordre renvoyé par Linear.
    latestComments: [...latest.nodes].sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    viaRequester: labels.nodes.some((l) => l.name === CREATED_BY_LABEL) || signedByRequester(issue.description),
    description: undefined, // lue seulement pour reconnaître l'auteur : la liste n'en a pas besoin
  }));
}

export type RecentComment = Comment & { issueId: string };

/**
 * Messages des 30 derniers jours sur les projets partagés, en une seule requête :
 * de quoi dire sur chaque carte qui a écrit en dernier, et alimenter « Ce qui a bougé ».
 */
export async function getRecentComments(projectIds: string[]): Promise<RecentComment[]> {
  if (projectIds.length === 0) return [];
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const d = await gql<{ comments: { nodes: (Comment & { issue: { id: string } | null })[] } }>(
    `query ($ids: [ID!], $since: DateTimeOrDuration!) {
      comments(first: 250, filter: { issue: { project: { id: { in: $ids } } }, createdAt: { gt: $since } }) {
        nodes { id body createdAt user { name } issue { id } }
      }
    }`,
    { ids: projectIds, since }
  );
  return d.comments.nodes
    .filter((c) => c.issue)
    .map(({ issue, ...c }) => ({ ...c, issueId: issue!.id }));
}

/**
 * Renvoie null si le ticket n'existe pas OU n'appartient pas à un projet partagé.
 * Une vraie panne (réseau, clé invalide) est relancée : elle doit afficher la page d'erreur,
 * pas un « introuvable » trompeur.
 */
export const getIssue = cache(async function getIssue(id: string): Promise<(Issue & { comments: Comment[] }) | null> {
  if (!/^[\w-]{1,64}$/.test(id)) return null; // ID manifestement invalide : inutile d'appeler Linear
  type R = { issue: (Issue & { comments: { nodes: Comment[] } }) | null };
  const fetchIssue = gql<R>(
    `query ($id: String!) {
      issue(id: $id) {
        id identifier title description dueDate createdAt updatedAt
        state { name type } project { id name }
        triagedAt startedAt completedAt canceledAt
        labels { nodes { name } }
        comments(first: 100) { nodes { id body createdAt user { name } } }
      }
    }`,
    { id }
  ).catch((e) => {
    if (e instanceof LinearError && e.notFound) return { issue: null } as R;
    throw e;
  });
  // Les deux appels sont indépendants : en parallèle, la page s'affiche deux fois plus vite.
  const [shared, d] = await Promise.all([getSharedProjects(), fetchIssue]);
  const issue = d.issue;
  if (!issue || !issue.project || !shared.some((p) => p.id === issue.project!.id)) return null; // cloisonnement
  const comments = [...issue.comments.nodes].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const { labels, ...rest } = issue as typeof issue & { labels: { nodes: { name: string }[] } };
  return {
    ...rest,
    comments,
    viaRequester: labels.nodes.some((l) => l.name === CREATED_BY_LABEL) || signedByRequester(rest.description),
  };
});

/* ---------- Écriture (création uniquement, jamais de suppression) ---------- */

async function getViewerId(): Promise<string> {
  const d = await gql<{ viewer: { id: string } }>(`query { viewer { id } }`);
  return d.viewer.id;
}

async function getCreatedByLabelId(teamId: string): Promise<string | null> {
  const d = await gql<{ issueLabels: { nodes: { id: string; team: { id: string } | null }[] } }>(
    `query ($name: String!) { issueLabels(filter: { name: { eq: $name } }) { nodes { id team { id } } } }`,
    { name: CREATED_BY_LABEL }
  );
  const match = d.issueLabels.nodes.find((l) => !l.team || l.team.id === teamId);
  return match?.id ?? null;
}

/**
 * Anti-doublon : si une tâche au même titre a été créée dans ce projet il y a moins de 2 minutes,
 * on la renvoie au lieu d'en créer une seconde (double toucher, réseau lent, retour arrière…).
 */
async function findRecentDuplicate(projectId: string, title: string): Promise<{ id: string } | null> {
  const since = new Date(Date.now() - 2 * 60_000).toISOString();
  const d = await gql<{ issues: { nodes: { id: string }[] } }>(
    `query ($pid: ID!, $title: String!, $since: DateTimeOrDuration!) {
      issues(first: 1, filter: { project: { id: { eq: $pid } }, title: { eq: $title }, createdAt: { gt: $since } }) {
        nodes { id }
      }
    }`,
    { pid: projectId, title, since }
  );
  return d.issues.nodes[0] ?? null;
}

export async function createIssue(input: {
  projectId: string;
  title: string;
  details: string;
  dueDate: string | null;
  /** Identifiant choisi sur l'appareil (UUID) : un même envoi rejoué ne crée jamais deux tâches. */
  id?: string;
}): Promise<{ id: string }> {
  // On ne fait JAMAIS confiance au formulaire : on revérifie que le projet est partagé.
  const project = (await getSharedProjects()).find((p) => p.id === input.projectId);
  if (!project) throw new LinearError("Projet non autorisé");
  if (!project.teamId) throw new LinearError("Ce projet n'est rattaché à aucune équipe Linear");

  const [duplicate, assigneeId, labelId] = await Promise.all([
    findRecentDuplicate(project.id, input.title),
    getViewerId(),
    getCreatedByLabelId(project.teamId),
  ]);
  if (duplicate) return duplicate;

  const signature = `_Demandé par ${REQUESTER} via la mini-app._`;
  const description = input.details ? `${input.details}\n\n---\n${signature}` : `---\n${signature}`;

  const d = await gql<{ issueCreate: { success: boolean; issue: { id: string } } }>(
    `mutation ($input: IssueCreateInput!) {
      issueCreate(input: $input) { success issue { id } }
    }`,
    {
      input: {
        id: input.id,
        teamId: project.teamId,
        projectId: project.id,
        title: input.title,
        description,
        dueDate: input.dueDate || undefined,
        assigneeId, // la tâche arrive directement dans TA liste
        labelIds: labelId ? [labelId] : undefined,
      },
    }
  );
  if (!d.issueCreate.success) throw new LinearError("Création refusée par Linear");
  return { id: d.issueCreate.issue.id };
}

export async function addComment(issueId: string, text: string, id?: string): Promise<void> {
  const issue = await getIssue(issueId); // même cloisonnement que la lecture
  if (!issue) throw new LinearError("Tâche introuvable", true);
  await gql(
    `mutation ($input: CommentCreateInput!) { commentCreate(input: $input) { success } }`,
    { input: { id, issueId: issue.id, body: `**${REQUESTER} :** ${text}` } }
  );
}

/** Un message déjà arrivé dans Linear (envoi rejoué après une coupure) ? */
export async function commentExists(id: string): Promise<boolean> {
  try {
    const d = await gql<{ comment: { id: string } | null }>(`query ($id: String!) { comment(id: $id) { id } }`, { id });
    return Boolean(d.comment);
  } catch (e) {
    if (e instanceof LinearError && e.notFound) return false;
    throw e;
  }
}
