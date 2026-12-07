---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

# Surface : toute l'app (accueil, tâche, nouvelle tâche, connexion, pages système)

Mode : Operate. Annette, associée d'Orderic, peu à l'aise avec la technique, téléphone et ordinateur à parts égales. Job : confier une tâche, savoir où en est chaque demande, répondre à Orderic. Contraintes : Linear reste la source de vérité ; pas d'outil de gestion de projet (ni filtres ni colonnes de statut) ; tutoiement ; confort de lecture ; bientôt PWA hors ligne (états « En attente d'envoi » à prévoir).

## Direction contract

THESIS : chaque demande se lit comme un départ en gare : son état d'un coup d'œil, à sa place dans une colonne alignée. Refuse la liste de cartes empilées sur fond clair et le kanban des outils de projet.

OWN-WORLD : identité na collabo (BRAND.md). Bleu nuit #0e1a3a en sol (≈60 %), panneaux blancs pour tout ce qui se lit (≈30 %), jaune #ffc72c (≈10 %) UNIQUEMENT pour l'action principale, le point du logo et le focus des champs. En-tête « na collabo. » (icône 36 px, Space Grotesk 700, point jaune) sur toutes les pages. Inter pour le texte, Space Grotesk pour les titres ; Barlow Semi Condensed pour statuts et en-têtes de colonnes (capitales espacées) et pour les dates (casse normale). Coins 10/16 px, filets fins, aucun dégradé.

STORY : Annette ouvre l'app, lit en haut ce qui a bougé, repère son projet, voit statut et échéance alignés, touche une ligne pour lire le fil et répondre ; confie une tâche du pouce.

FIRST VIEWPORT : en-tête « na collabo. » puis « Nos tâches » et chapeau sur bleu nuit ; bandeau « Ce qui a bougé » sur bleu nuit, titre blanc en capitales condensées ; puis le panneau blanc du premier projet, en-têtes Tâche · Pour le · Statut, lignes alignées. Action primaire : bouton jaune « + Confier une tâche » en barre basse sur mobile, en-tête sur ordinateur.

FORM : tableau d'affichage (candidat 3 sur 7, assigné par le tirage). seed:0ca43dc51eaefa15. Signature : la cellule de statut qui a changé depuis la dernière visite bascule une fois (volet à lamelles), cadre bleu nuit ; rien sous prefers-reduced-motion.

FINISH : unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
