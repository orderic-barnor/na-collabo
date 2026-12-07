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
  paper-mine-edge: "#e3dcd3"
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
  section-title:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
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
  small: "4px"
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
    borderColor: "{colors.paper-mine-edge}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.card}"
    padding: "10px 14px"
  message-from-orderic:
    backgroundColor: "{colors.sheet-white}"
    borderColor: "{colors.field-line}"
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
  badge-new:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.sheet-white}"
    typography: "{typography.badge}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  whats-new:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.card}"
    padding: "4px 14px"
  button-quiet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  draft-note:
    backgroundColor: "{colors.paper-mine}"
    textColor: "{colors.pencil-grey}"
    rounded: "{rounded.control}"
    padding: "4px 14px"
  thumb-bar:
    backgroundColor: "{colors.cream-paper}"
    padding: "12px 16px"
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
- **Papier d'Annette** (#f3efe9, contour #e3dcd3) : le fond de ses propres messages dans le fil, et du bandeau « On a gardé ton brouillon ».
- **Gris crayon** (#5f5852) : les métadonnées (échéance, projet), les textes d'aide, les liens secondaires. Un seul style de lien secondaire : gris et souligné au repos (« ← Nos tâches », « + Confier ici », « Se déconnecter », « Tout marquer comme vu »), magenta ou noir au survol. 6,6:1 sur le papier crème.
- **Ligne de pli** (#e8e3dd) : les bordures décoratives (cartes, description, messages). Jamais pour un contrôle.
- **Contour de champ** (#958c84) : la bordure des champs et du bouton « Afficher ». 3,1:1 minimum, pour qu'un champ se voie.

### Statuts
Pastilles claires à texte foncé, toutes au-dessus de 4,8:1. Le libellé suit le vocabulaire de la boîte aux lettres.
- **Reçue** (#3d4f7a sur #e6ebf5) : bleu ardoise, pas encore planifiée.
- **Prévue** (#4a4541 sur #ebe7e2) : gris chaud.
- **En cours** (#7a4a00 sur #fbecd0) : ambre.
- **Terminée** (#1e5e3a sur #e0f0e6) : vert.
- **Annulée** (#6b6560 sur #efece8) : gris pâle.
- **Échéance passée** : encre noire en demi-gras (500, pour ne pas rivaliser avec le titre), écrite sans reproche (« Pour le 1er décembre, c'est passé »). L'échéance est le souhait d'Annette ; le rouge (#c62828) reste réservé aux erreurs de saisie.

### Messages
- **Confirmation** : fond #e8f5e9, bordure #c8e6c9 (« Tâche NOR-12 ajoutée »).
- **Erreur** : fond #ffebee, bordure #ffcdd2 (« Code incorrect. »).

### Named Rules
**The One Ink Rule.** Le magenta d'encre est réservé à ce qu'Annette peut faire, et un seul élément magenta plein par écran. Une information, un statut, une nouveauté ou une décoration ne le portent jamais : la pastille « Nouveau » est à l'encre noire. Les liens secondaires sont gris au repos et ne passent au magenta qu'au survol.

## Typography

**Display Font:** aucune ; la hiérarchie repose sur le poids et la taille.
**Body Font:** system-ui (avec -apple-system, sans-serif)

**Character:** la police du téléphone ou de l'ordinateur d'Annette, donc familière et sans temps de chargement. L'app parle avec la voix de l'appareil, pas avec une voix de marque.

### Hierarchy
- **Headline** (700, 1.4rem, 1.5) : le titre de la page (« Nos tâches », « Nouvelle tâche ») et le titre d'une tâche.
- **Section title** (700, 1.0625rem, encre noire, casse normale) : le nom de chaque projet tel qu'Orderic l'écrit, « Ce qui a bougé », « Échanges ». Jamais en capitales : un nom propre se lit mieux en casse normale.
- **Body** (400, 16px, 1.5) : le texte courant, la description et les commentaires. Paragraphes, aides et méta en `text-wrap: pretty` (pas de mot orphelin), titres de carte en `balance`, heures insécables (« 3 décembre à 14 h 25 » ne se coupe pas).
- **Label** (600, 16px) : les libellés de formulaire et le texte des boutons.
- **Meta** (400, 0.9375rem, gris crayon) : l'échéance, le projet, la référence NOR.
- **Badge** (600, 0.875rem) : le libellé de statut dans sa pastille.

### Named Rules
**The 16px Floor Rule.** Le texte qu'Annette lit ou saisit ne descend jamais sous 16 px. Seules la meta (15 px) et la pastille (14 px) descendent en dessous, et jamais pour une consigne, une erreur, un auteur de message ou une action.

## Layout

Une seule colonne centrée de 640 px maximum, avec des marges de 20 px en haut, 16 px sur les côtés et 60 px en bas. Aucune grille : la même colonne sert sur téléphone et sur ordinateur. Un seul point de rupture (600 px) : sous cette largeur, l'action principale de l'accueil descend dans une barre fixée en bas, à portée du pouce. Toute cible tactile fait au moins 44 px de haut (boutons, champs, liens « ← Nos tâches », « + Confier ici », « Annuler », résumé des tâches repliées).

- **En-tête de page** : le titre à gauche, l'action principale à droite (flex, écart de 12 px, alignés au centre).
- **Liste** : les cartes sont empilées avec 8 px d'écart ; chaque projet ouvre une section à 28 px du précédent.
- **Formulaires** : chaque libellé est placé au-dessus de son champ (14 px avant, 4 px après) et chaque champ prend toute la largeur.
- **Échelle d'espacement** observée : 4, 8, 12, 14, 16, 20, 28 px.

## Elevation & Depth

Le système est entièrement plat : il n'y a aucune ombre, même pour la barre du pouce (séparée du contenu par un filet de 1 px). La profondeur vient d'une feuille blanche posée sur le papier crème, avec une bordure d'un pixel en ligne de pli. Les messages d'Annette sont sur un papier un ton plus chaud (#f3efe9) plutôt que plus haut.

### Named Rules
**The Paper Stack Rule.** Deux niveaux seulement : le papier (fond) et la feuille (carte, champ, description). Aucune troisième couche ni ombre portée.

## Shapes

Coins doucement arrondis, sans excès :
- 10 px pour tout ce qu'on touche (boutons, champs, messages) ;
- 12 px pour les conteneurs (cartes de tâche, description) ;
- une pastille entièrement arrondie (99 px) pour les statuts et « Nouveau » ;
- 4 px pour les petits détails : l'anneau de focus autour d'un lien, le code en ligne.

Les bordures font toujours 1 px. Aucun filet sur un seul côté, sauf le filet haut de la barre du pouce, qui la sépare de la page.

## Components

Net et sobre : l'information d'abord, l'accent seulement pour l'action.

### Buttons
- **Shape :** coins arrondis (10 px).
- **Primary :** fond magenta d'encre, texte blanc en gras (600), marges intérieures de 10 px × 16 px, 44 px de haut minimum. Une seule occurrence par écran ; le libellé nomme l'action et le destinataire (« Confier à Orderic »).
- **Raccourci :** ⌘/Ctrl + Entrée envoie un formulaire ; « ou ⌘/Ctrl + Entrée » s'affiche en gris à côté du bouton, seulement avec clavier et souris.
- **Hover / Active :** #a3134c au survol, 1 px vers le bas à l'appui.
- **Envoi en cours :** désactivé, opacité 0,6, libellé « Envoi en cours… » ou « Vérification… ».
- **Focus :** anneau de 3 px magenta, décalé de 2 px, sur tous les contrôles.
- **Action secondaire :** un lien texte gris (« Finir plus tard », « ← Nos tâches ») à côté, jamais un second bouton plein.
- **Quiet :** fond blanc, contour #958c84, texte noir en gras. Pour une action à confirmer qui ne doit pas attirer l'œil (« Me déconnecter »).
- **Barre du pouce (< 600 px) :** sur l'accueil, « + Confier une tâche » occupe une bande fixée en bas (papier crème, filet haut, marges de 12 px × 16 px, zone sûre respectée), bouton pleine largeur de 48 px.

### Status badge
- **Style :** pastille arrondie, texte foncé en gras (600) à 0.875rem sur fond clair de la couleur du statut, sans retour à la ligne.
- **Placement :** dans la liste, à droite du titre ; sur la page d'une tâche, sur sa propre ligne sous le titre, suivie d'une phrase qui explique le statut et de « Depuis le 3 décembre. » en meta.
- **Aide :** « Ce que veulent dire les statuts », un `<details>` replié en bas de l'accueil, après la liste ; il explique aussi la pastille « Nouveau ».

### Task card
- **Corner Style :** 12 px.
- **Background :** feuille blanche, bordure de 1 px en ligne de pli.
- **Internal Padding :** 12 px × 14 px.
- **Contenu :** le titre en gras et le statut sur la première ligne ; l'échéance en meta sur la seconde ; puis une ligne d'activité, dans cet ordre de priorité :
  - « Envoyée » + « à l'instant » pour la tâche qu'Annette vient de confier ;
  - « Nouveau » + un mot-clé (« commencée », « réponse ») + l'heure, si la nouvelle est déjà racontée dans « Ce qui a bougé » ; sinon « Nouveau » + la phrase (« Orderic l'a prévue ») + l'heure ;
  - « Ton message attend sa réponse · depuis 2 jours » quand le dernier mot est à Annette (« Ta relance… » sur une tâche close relancée, qui sort alors du repli) ;
  - « Orderic t'a répondu · heure ».
  Pas d'identifiant Linear. Une tâche créée par Orderic porte « Ajoutée par Orderic » en meta.
- **Ordre :** la tâche tout juste confiée, puis les nouveautés, puis ce qui attend une réponse depuis plus de 2 jours, puis les échéances. Les projets vivants passent avant les projets vides.
- **Nouveau / Envoyée :** la carte prend un contour #958c84 et passe en tête de sa section. La pastille disparaît dès qu'Annette ouvre la tâche ou touche « Tout marquer comme vu ». Ce qui précède le dernier message d'Annette n'est jamais « Nouveau » (déduit de Linear, valable sur tous ses appareils) ; un appareil neuf rattrape les 7 derniers jours.
- **Interaction :** le lien ne porte que le titre (nom court au lecteur d'écran), étiré sur toute la carte, et il est décrit par le statut, l'échéance et la nouvelle (`aria-describedby`) ; l'anneau de focus entoure la carte entière.
- **Survol :** la bordure fonce et le titre se souligne.

### Inputs / Fields
- **Style :** pleine largeur, fond blanc, bordure de 1 px #958c84, coins de 10 px, marges intérieures de 10 px × 12 px, police et couleur héritées (16 px), 44 px de haut minimum.
- **Libellé :** au-dessus, en gras ; « (facultatif) » en gris pour les champs optionnels ; texte d'aide permanent en gris sous le libellé quand une règle doit être connue.
- **Zone de texte :** 110 px de hauteur minimum, redimensionnable verticalement.
- **Focus :** anneau magenta de 3 px.
- **Erreur :** bordure rouge et message rouge en gras sous le champ (aria-invalid, aria-describedby), le focus va au premier champ fautif. Un bandeau en tête de formulaire seulement pour une panne. La saisie n'est jamais effacée.
- **Brouillon :** gardé sur l'appareil, même après « Finir plus tard ». Au retour, un bandeau papier d'Annette : « On a gardé ton brouillon. Effacer » (et « Il était pour « LBA ». Le remettre dans ce projet » si elle arrive par un autre projet). « Effacer » (à droite, à 16 px de toute autre action) laisse 8 secondes pour « Annuler ». Si le brouillon était pour un autre projet que le lien suivi, aucun projet n'est coché : Annette choisit.
- **Choix du projet :** jusqu'à 4 projets, des boutons radio visibles en feuilles de 48 px (contour noir et gras pour le choix fait) ; au-delà, une liste déroulante.

### Notices
- **Style :** bandeau à coins de 10 px, marges intérieures de 10 px × 14 px, 12 px au-dessus et en dessous. Vert pour une confirmation, rouge pour une erreur.

### Message (fil d'échanges)
- **Première lettre :** la demande elle-même ouvre le fil (« Toi → Orderic · la demande, 29 novembre à 12 h 06 ») ; pour une tâche d'Orderic, « Orderic · la note de départ », sans flèche.
- **Reprise :** un filet « Nouveau depuis ta dernière visite » précède le premier message d'Orderic non lu, et la page s'y place à l'ouverture.
- **Fin de page :** la référence NOR en meta, puis « ← Revenir à nos tâches ».
- **Signature :** la pièce qui incarne la boîte aux lettres. Deux voix : « Toi » à droite sur papier #f3efe9 (contour #e3dcd3), « Orderic » à gauche sur feuille blanche au contour plus net (#958c84), 88 % de la largeur au maximum.
- **En-tête :** l'auteur en gras et le sens de l'envoi en gris (« Toi → Orderic », « Orderic → toi »), puis « aujourd'hui à 14 h 05 », « hier à 9 h 30 » ou « 4 décembre à 9 h 30 ».
- **Attente :** sous le dernier message d'Annette d'une tâche ouverte, en meta alignée à droite : « Pas encore de réponse d'Orderic, depuis 3 heures. »
- **Corps :** markdown rendu (gras, italique, listes, liens magenta ouverts dans un nouvel onglet). Une adresse collée telle quelle s'affiche raccourcie (« drive.google.com/… »), l'adresse complète en infobulle.

### Ce qui a bougé
- **Style :** une feuille blanche en tête de l'accueil, titre « Ce qui a bougé », 3 lignes au plus (une par tâche) séparées par la ligne de pli, puis un pied : « Et n autres tâches, marquées « Nouveau » plus bas » (ou « dans les tâches terminées ou annulées ») et « Tout marquer comme vu ». Ce dernier s'annonce (« C'est noté, tout est marqué comme vu. Annuler ») et se rattrape pendant 8 secondes.
- **Ligne :** la phrase en gras sur 2 lignes au plus (« Orderic a commencé « Affiche… » », « Orderic t'a répondu » + extrait de 60 caractères, sur une ligne au téléphone), l'heure du message en meta et, si besoin, le statut en complément avec sa propre heure (« · commencée aujourd'hui à 16 h 21 »). Les titres cités sont coupés au mot (42 caractères) pour garder leur guillemet fermant. Le lien porte la phrase, étiré sur toute la ligne.
- **Vide :** une phrase en meta à la place : « Rien de neuf pour l'instant. Quand Orderic avance sur une tâche ou te répond, tu le verras ici, en haut. »

### Aide et confirmations
- **Statuts expliqués :** un `<details>` « Ce que veulent dire les statuts » en bas de l'accueil, chaque pastille suivie d'une phrase.
- **Déconnexion :** « Se déconnecter » ouvre une feuille de confirmation (« Tu devras entrer à nouveau le code d'accès… ») avec « Me déconnecter » (quiet) et « Rester ici ».

### Collapsed list
- **Style :** un élément `<details>` natif ; son résumé « n tâches terminées ou annulées » est en gris crayon, suivi d'une pastille « n nouveauté(s) » s'il y a du neuf dedans.
- **Projet vide :** « Rien en cours ici pour l'instant. Confier une tâche dans ce projet » (lien gris), au lieu de « + Confier ici » dans l'en-tête. On replie plutôt que de masquer.

## Do's and Don'ts

### Do:
- **Do** réserver le magenta d'encre (#c2185b) aux actions (The One Ink Rule).
- **Do** signaler la nouveauté à l'encre noire et faire disparaître la pastille dès que la tâche est ouverte.
- **Do** dire chaque nouvelle à un seul endroit en entier, et dire depuis quand Annette attend une réponse.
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
- **Don't** écrire une échéance passée en rouge ou avec « en retard » : c'est le souhait d'Annette, pas une faute d'Orderic.
- **Don't** remettre les noms de projet en capitales grises, ni distinguer les voix du fil par un filet coloré sur un côté.
- **Don't** introduire une seconde couleur d'accent ni de police web sans raison produit.
- **Don't** montrer le vocabulaire de Linear (ticket, issue, statut Linear) dans l'interface.
- **Don't** transformer la liste en tableau, en vue en colonnes ou en écran à filtres : c'est une boîte aux lettres, pas un outil de gestion de projet.
