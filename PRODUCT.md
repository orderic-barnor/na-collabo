# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Annette**, collaboratrice et associée d'Orderic. Annette et Orderic travaillent ensemble sur des projets communs ; Annette lui délègue une partie du travail (ex. : une affiche pour un événement) et veut savoir où en est chaque demande sans avoir à relancer.

Elle utilise l'app autant sur téléphone (ajout ou vérification rapide, en mobilité) que sur ordinateur (rédaction de demandes plus détaillées). Elle est peu à l'aise avec la technique : elle ne connaît pas Linear et n'a pas à le connaître.

Utilisateur secondaire, indirect : **Orderic**, qui reçoit les demandes dans son Linear (équipe NOR) et n'utilise pas l'app lui-même pour traiter les tâches.

## Product Purpose

Donner à Annette un point d'entrée simple vers le travail qu'elle confie à Orderic : déposer une demande, suivre son avancement, échanger dessus. Côté Orderic, tout arrive dans son outil habituel, sans double saisie.

Réussite : Annette dépose et suit ses demandes seule, sans demander « tu as vu mon message ? », et Orderic n'a jamais à recopier une demande.

## Positioning

Une fenêtre étroite et sûre sur le Linear d'Orderic, pas un outil de gestion de projet de plus. Annette ne voit que les projets explicitement partagés avec elle, ne peut rien supprimer, et chaque demande devient un vrai ticket Linear assigné à Orderic.

## Operating Context

- Annette se connecte avec un code d'accès qu'Orderic lui donne ; la session dure 90 jours.
- Les « projets » visibles sont les projets Linear portant le label « Partagé Annette ». Orderic en ajoute ou en retire depuis Linear, sans toucher au code.
- Une demande créée devient un ticket Linear assigné à Orderic, avec le label « Via Annette ».
- Le statut est piloté par Orderic dans Linear ; Annette le voit traduit : À trier, À faire, En cours, Terminé, Annulé.
- Pour annuler ou modifier une demande, Annette laisse un commentaire ; Orderic agit dans Linear.

## Capabilities and Constraints

- Fonctions : voir les tâches par projet (en cours, puis terminées/annulées repliées), créer une tâche (projet, titre, détails, échéance), consulter une tâche et ses commentaires, commenter.
- Aucune suppression ni modification directe de statut, par conception.
- Next.js 15 (App Router, server actions), React 19, TypeScript, CSS simple ; déploiement prévu sur Vercel.
- La clé API Linear reste côté serveur, avec des droits limités (lecture, création de tickets, création de commentaires).
- Interface entièrement en français.
- Terminologie côté Annette : « tâche », « projet », « échanges », jamais « ticket », « issue » ou « statut Linear ».

## Brand Commitments

- Tutoiement et ton chaleureux, comme dans la voix actuelle (« Entre le code d'accès qu'Orderic t'a donné », « Nos tâches »).
- Le vocabulaire est partagé : « nos tâches », pas « mes tickets ».

## Evidence on Hand

Aucun logo, aucune identité visuelle et aucun contenu de démonstration. Les données réelles viennent de Linear.

## Product Principles

1. **Évident sans explication.** Annette ne doit jamais avoir besoin qu'on lui montre comment faire ; pas de jargon technique.
2. **Linear reste la source de vérité.** L'app affiche et transmet ; elle ne stocke rien et ne contredit jamais Linear.
3. **Étroit par conception.** Moins de fonctions, mais aucune qui puisse casser ou exposer quelque chose.
4. **Une relation de travail, pas un guichet.** Le ton et la forme traduisent une collaboration entre associés.

## Accessibility & Inclusion

- Confort de lecture prioritaire : textes de taille généreuse et contrastes forts.
- Utilisable aussi bien au doigt sur téléphone qu'à la souris sur ordinateur.
