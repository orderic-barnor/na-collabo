---
name: Nos tâches
description: La boîte aux lettres partagée entre Annette et Orderic, branchée sur Linear.
colors:
  ink-magenta: "#c2185b"
  cream-paper: "#faf8f5"
  sheet-white: "#ffffff"
  ink-black: "#1d1b19"
  ink-magenta-deep: "#a3134c"
  ink-magenta-tint: "#f8dbe6"
  paper-mine: "#f3efe9"
  pencil-grey: "#5f5852"
  fold-line: "#e8e3dd"
  field-line: "#958c84"
  status-received-bg: "#e6ebf5"
  status-received-fg: "#3d4f7a"
  status-planned-bg: "#ebe7e2"
  status-planned-fg: "#4a4541"
  status-doing-bg: "#fbecd0"
  status-doing-fg: "#7a4a00"
  status-done-bg: "#e0f0e6"
  status-done-fg: "#1e5e3a"
  status-canceled-bg: "#efece8"
  status-canceled-fg: "#6b6560"
  alert-red: "#c62828"
  notice-green-bg: "#e8f5e9"
  notice-green-line: "#a5d6a7"
  error-red-bg: "#ffebee"
  error-red-line: "#ef9a9a"
typography:
  headline:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.5
  section-label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.04em"
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  meta:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  badge:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "10px"
  card: "12px"
  pill: "99px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  section: "28px"
components:
  button-primary:
    backgroundColor: "{colors.ink-magenta}"
    textColor: "{colors.sheet-white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.ink-magenta-deep}"
  task-card:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.card}"
    padding: "12px 14px"
  message-from-me:
    backgroundColor: "{colors.paper-mine}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.card}"
    padding: "10px 14px"
  message-from-orderic:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.card}"
    padding: "10px 14px"
  input-field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-black}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  status-badge-doing:
    backgroundColor: "{colors.status-doing-bg}"
    textColor: "{colors.status-doing-fg}"
    typography: "{typography.badge}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
---

# Design System: Nos tâches

## Overview

**Creative North Star: "La boîte aux lettres"**

Annette dépose une demande, puis reçoit des nouvelles. L'app ne doit donner que deux impressions : sa demande est bien arrivée, et elle sait où elle en est. L'interface est sobre et rassurante, et tout tourne autour de l'échange : une pile de lettres sur un papier crème, une seule encre de couleur pour ce qui demande un geste.

La densité est faible : une colonne étroite (640 px), une tâche par carte, des titres en clair. Rien ne doit rappeler un outil de gestion de projet. Ni tableau, ni filtres, ni colonnes de statut : une liste par projet, les tâches en cours d'abord, le reste replié. L'app est en mode Operate : la clarté prime sur l'expression, et la personnalité tient dans le ton tutoyé et dans l'encre magenta.

Le fil d'échanges est le cœur de la métaphore : deux voix, comme deux correspondants. Les messages d'Annette (« Toi ») sont posés à droite sur un papier plus chaud, ceux d'Orderic à gauche sur une feuille blanche. Tout ce qui vient de Linear et n'a pas de sens pour Annette (identifiant, signature technique, markdown brut) est traduit ou retiré à l'affichage.

**Key Characteristics:**
- Fond crème, feuilles blanches, encre presque noire : une palette chaude, jamais froide.
- Une seule couleur d'action, le magenta d'encre.
- Police système, aucune police web chargée.
- Une colonne de 640 px, pensée d'abord pour le téléphone.
- Plat : des bordures fines plutôt que des ombres.

## Colors

Une palette chaude de papier et d'encre, avec un seul accent saturé, plus une petite gamme de statuts.

### Primary
- **Magenta d'encre** (#c2185b) : la couleur de l'action. Elle remplit le bouton principal (« + Confier une tâche », « Confier à Orderic », « Envoyer à Orderic », « Entrer »), colore les liens d'action (« + Confier ici », liens dans les messages) et l'anneau de focus. Survol : #a3134c. Sélection de texte : #f8dbe6.

### Neutral
- **Papier crème** (#faf8f5) : le fond de toutes les pages.
- **Feuille blanche** (#ffffff) : le fond des cartes, de la description d'une tâche et des champs. Une feuille posée sur le papier.
- **Encre noire** (#1d1b19) : le texte principal et les titres.
- **Papier d'Annette** (#f3efe9) : le fond de ses propres messages dans le fil.
- **Gris crayon** (#5f5852) : les métadonnées (échéance, projet), les intertitres, les textes d'aide, « ← Nos tâches ». 6,6:1 sur le papier crème.
- **Ligne de pli** (#e8e3dd) : les bordures décoratives (cartes, description, messages). Jamais pour un contrôle.
- **Contour de champ** (#958c84) : la bordure des champs et du bouton « Afficher ». 3,1:1 minimum, pour qu'un champ se voie.

### Statuts
Pastilles claires à texte foncé, toutes au-dessus de 4,8:1. Le libellé suit le vocabulaire de la boîte aux lettres.
- **Reçue** (#3d4f7a sur #e6ebf5) : bleu ardoise, pas encore planifiée.
- **Prévue** (#4a4541 sur #ebe7e2) : gris chaud.
- **En cours** (#7a4a00 sur #fbecd0) : ambre.
- **Terminée** (#1e5e3a sur #e0f0e6) : vert.
- **Annulée** (#6b6560 sur #efece8) : gris pâle.
- **En retard** (#c62828) : texte rouge en gras, uniquement sur l'échéance dépassée d'une tâche encore ouverte, écrit en toutes lettres (« prévue pour le 1er décembre, en retard »).

### Messages
- **Confirmation** : fond #e8f5e9, bordure #c8e6c9 (« Tâche NOR-12 ajoutée »).
- **Erreur** : fond #ffebee, bordure #ffcdd2 (« Code incorrect. »).

### Named Rules
**The One Ink Rule.** Le magenta d'encre est réservé à ce qu'Annette peut faire. Une information, un statut ou une décoration ne le portent jamais.

## Typography

**Display Font:** aucune ; la hiérarchie repose sur le poids et la taille.
**Body Font:** system-ui (avec -apple-system, sans-serif)

**Character:** la police du téléphone ou de l'ordinateur d'Annette, donc familière et sans temps de chargement. L'app parle avec la voix de l'appareil, pas avec une voix de marque.

### Hierarchy
- **Headline** (700, 1.4rem, 1.5) : le titre de la page (« Nos tâches », « Nouvelle tâche ») et le titre d'une tâche.
- **Section label** (700, 1rem, capitales, interlettrage 0.04em, gris crayon) : le nom de chaque projet dans la liste, et « Échanges ».
- **Body** (400, 16px, 1.5) : le texte courant, la description et les commentaires. Les retours à la ligne saisis sont conservés.
- **Label** (600, 16px) : les libellés de formulaire et le texte des boutons.
- **Meta** (400, 0.9375rem, gris crayon) : l'échéance, le projet, la référence NOR.
- **Badge** (600, 0.875rem) : le libellé de statut dans sa pastille.

### Named Rules
**The 16px Floor Rule.** Le texte qu'Annette lit ou saisit ne descend jamais sous 16 px. Seules la meta (15 px) et la pastille (14 px) descendent en dessous, et jamais pour une consigne, une erreur, un auteur de message ou une action.

## Layout

Une seule colonne centrée de 640 px maximum, avec des marges de 20 px en haut, 16 px sur les côtés et 60 px en bas. Aucune grille et aucun point de rupture : la même colonne sert sur téléphone et sur ordinateur. Toute cible tactile fait au moins 44 px de haut (boutons, champs, liens « ← Nos tâches », « + Confier ici », « Annuler », résumé des tâches repliées).

- **En-tête de page** : le titre à gauche, l'action principale à droite (flex, écart de 12 px, alignés au centre).
- **Liste** : les cartes sont empilées avec 8 px d'écart ; chaque projet ouvre une section à 28 px du précédent.
- **Formulaires** : chaque libellé est placé au-dessus de son champ (14 px avant, 4 px après) et chaque champ prend toute la largeur.
- **Échelle d'espacement** observée : 4, 8, 12, 14, 16, 20, 28 px.

## Elevation & Depth

Le système est entièrement plat : il n'y a aucune ombre. La profondeur vient d'une feuille blanche posée sur le papier crème, avec une bordure d'un pixel en ligne de pli. Les messages d'Annette sont sur un papier un ton plus chaud (#f3efe9) plutôt que plus haut.

### Named Rules
**The Paper Stack Rule.** Deux niveaux seulement : le papier (fond) et la feuille (carte, champ, description). Aucune troisième couche ni ombre portée.

## Shapes

Coins doucement arrondis, sans excès :
- 10 px pour tout ce qu'on touche (boutons, champs, messages) ;
- 12 px pour les conteneurs (cartes de tâche, description) ;
- une pastille entièrement arrondie (99 px) pour les statuts.

Les bordures font toujours 1 px. Aucun filet sur un seul côté.

## Components

Net et sobre : l'information d'abord, l'accent seulement pour l'action.

### Buttons
- **Shape :** coins arrondis (10 px).
- **Primary :** fond magenta d'encre, texte blanc en gras (600), marges intérieures de 10 px × 16 px, 44 px de haut minimum. Une seule occurrence par écran ; le libellé nomme l'action et le destinataire (« Confier à Orderic »).
- **Hover / Active :** #a3134c au survol, 1 px vers le bas à l'appui.
- **Envoi en cours :** désactivé, opacité 0,6, libellé « Envoi en cours… » ou « Vérification… ».
- **Focus :** anneau de 3 px magenta, décalé de 2 px, sur tous les contrôles.
- **Action secondaire :** un lien texte gris (« Annuler », « ← Nos tâches ») à côté, jamais un second bouton plein.

### Status badge
- **Style :** pastille arrondie, texte foncé en gras (600) à 0.875rem sur fond clair de la couleur du statut, sans retour à la ligne.
- **Placement :** dans la liste, à droite du titre ; sur la page d'une tâche, sur sa propre ligne sous le titre, suivie d'une phrase qui explique le statut.

### Task card
- **Corner Style :** 12 px.
- **Background :** feuille blanche, bordure de 1 px en ligne de pli.
- **Internal Padding :** 12 px × 14 px.
- **Contenu :** le titre en gras et le statut sur la première ligne ; l'échéance en meta sur la seconde (rouge si en retard). Pas d'identifiant Linear.
- **Interaction :** toute la carte est un lien vers la tâche ; la bordure fonce au survol.

### Inputs / Fields
- **Style :** pleine largeur, fond blanc, bordure de 1 px #958c84, coins de 10 px, marges intérieures de 10 px × 12 px, police et couleur héritées (16 px), 44 px de haut minimum.
- **Libellé :** au-dessus, en gras ; « (facultatif) » en gris pour les champs optionnels ; texte d'aide permanent en gris sous le libellé quand une règle doit être connue.
- **Zone de texte :** 110 px de hauteur minimum, redimensionnable verticalement.
- **Focus :** anneau magenta de 3 px.
- **Erreur :** bordure rouge et message rouge en gras sous le champ (aria-invalid, aria-describedby). Un bandeau en tête de formulaire seulement pour une panne. La saisie n'est jamais effacée, et un brouillon est gardé sur l'appareil.

### Notices
- **Style :** bandeau à coins de 10 px, marges intérieures de 10 px × 14 px, 12 px au-dessus et en dessous. Vert pour une confirmation, rouge pour une erreur.

### Message (fil d'échanges)
- **Signature :** la pièce qui incarne la boîte aux lettres. Deux voix : « Toi » à droite sur papier #f3efe9, « Orderic » à gauche sur feuille blanche, 88 % de la largeur au maximum.
- **En-tête :** l'auteur en gras, puis « aujourd'hui à 14 h 05 », « hier à 9 h 30 » ou « 4 décembre à 9 h 30 ».
- **Corps :** markdown rendu (gras, italique, listes, liens magenta ouverts dans un nouvel onglet), coupure des URL longues.

### Collapsed list
- **Style :** un élément `<details>` natif ; son résumé « Terminées / annulées (n) » est en gris crayon. On replie plutôt que de masquer.

## Do's and Don'ts

### Do:
- **Do** réserver le magenta d'encre (#c2185b) aux actions (The One Ink Rule).
- **Do** rester sur deux niveaux, papier crème et feuille blanche, séparés par une bordure de 1 px en #e8e3dd.
- **Do** garder une colonne unique de 640 px maximum, qui fonctionne au doigt comme à la souris.
- **Do** écrire au moins à 16 px tout ce qu'Annette lit ou saisit (The 16px Floor Rule).
- **Do** accompagner chaque couleur de statut d'un libellé en clair (« En cours », « Terminé »).
- **Do** donner à chaque contrôle ses états : survol, focus magenta, envoi en cours, erreur sous le champ.
- **Do** traduire tout ce qui vient de Linear avant de l'afficher : statuts en vocabulaire de boîte aux lettres, dates en toutes lettres, markdown rendu, signature retirée.

### Don't:
- **Don't** revenir à des pastilles pleines à texte blanc : les anciennes (ambre, gris, vert) échouaient toutes au contraste de 4,5:1.
- **Don't** utiliser la ligne de pli (#e8e3dd) comme bordure de champ : 1,3:1, invisible.
- **Don't** ajouter d'ombres, de dégradés ou de troisième niveau de surface.
- **Don't** introduire une seconde couleur d'accent ni de police web sans raison produit.
- **Don't** montrer le vocabulaire de Linear (ticket, issue, statut Linear) dans l'interface.
- **Don't** transformer la liste en tableau, en vue en colonnes ou en écran à filtres : c'est une boîte aux lettres, pas un outil de gestion de projet.
