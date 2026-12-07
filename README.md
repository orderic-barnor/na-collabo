# Mini-app tâches — Annette ↔ Linear

Annette ajoute et suit ses tâches ici. Elles arrivent dans le Linear d'Orderic (équipe NOR), assignées à lui, avec le label **Via Annette**.

## Comment ça marche

```
Navigateur d'Annette ──(formulaire)──▶ Server action Next.js ──(clé API, côté serveur)──▶ Linear
```

- **Types de tâches = projets Linear portant le label de projet « Partagé Annette ».**
  Pour en ajouter un : crée un projet dans Linear et mets-lui ce label. Il apparaît dans l'app, sans rien recoder.
  Pour en retirer un : enlève le label (le projet et ses tickets restent intacts dans Linear).
- **Cloisonnement** : l'app ne lit et n'écrit que dans ces projets. Un ticket d'un autre projet renvoie un 404, même si on devine son ID.
- **Pas de suppression** : l'app n'en propose pas, et la clé API n'en a pas le droit (voir plus bas).
- Pour annuler une tâche, Annette laisse un commentaire et c'est toi qui changes le statut dans Linear.

## Installation

1. **Clé API Linear à droits limités** : Linear → Settings → Security & access → Personal API keys → New.
   Coche uniquement **Read**, **Create issues** et **Create comments** (pas Write, pas Admin), et limite-la à l'équipe Nort's si c'est proposé.
2. `cp .env.example .env.local` puis remplis les valeurs (`openssl rand -hex 32` pour `SESSION_SECRET`).
3. `npm install && npm run dev` puis ouvre http://localhost:3000.
4. **Vercel** : importe le repo et ajoute les mêmes variables d'environnement dans Settings → Environment Variables.

## Sécurité, en bref

- La clé Linear ne quitte jamais le serveur (`import "server-only"` dans `lib/linear.ts`).
- Chaque page **et** chaque server action appelle `requireAuth()`. Une server action est un endpoint public : cacher le bouton ne suffit pas.
- Pour révoquer l'accès d'Annette : change `ACCESS_CODE` sur Vercel. L'ancien cookie devient invalide.
- Choisis un code long (4-5 mots). Il n'y a pas de limitation du nombre d'essais.
