---
name: na collabo
description: Le tableau des départs partagé entre Annette et Orderic, branché sur Linear, à l'identité na collabo.
colors:
  navy: "#0e1a3a"
  navy-raised: "#16244d"
  navy-line: "#2a3760"
  on-navy: "#ffffff"
  on-navy-muted: "#a9b4cf"
  panel: "#ffffff"
  ink: "#0e1a3a"
  muted: "#5b6785"
  rule: "#dfe4ee"
  rule-soft: "#eef1f6"
  paper-mine: "#eef2f8"
  message-line: "#c9d1df"
  field-line: "#7d889c"
  yellow: "#ffc72c"
  yellow-hover: "#ffd45e"
  doing-bg: "#dce4f7"
  alert: "#b3261e"
  notice-bg: "#dff3e8"
  notice-fg: "#0e3b24"
  error-bg: "#fde4e4"
  error-fg: "#7a1010"
typography:
  brand:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  meta:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  board-status:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.08em"
  board-heading:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
  board-columns:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.12em"
  board-date:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
    fontFeature: "tnum"
rounded:
  small: "6px"
  control: "10px"
  banner: "12px"
  panel: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  panel-x-wide: "24px"
  section: "32px"
components:
  brand-header:
    textColor: "{colors.on-navy}"
    typography: "{typography.brand}"
    rounded: "{rounded.control}"
    padding: "16px 16px 0"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.yellow-hover}"
  button-quiet:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    height: "44px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "6px 16px 12px"
  status-received:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  status-planned:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  status-doing:
    backgroundColor: "{colors.doing-bg}"
    textColor: "{colors.navy}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  status-done:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.on-navy-muted}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  status-canceled:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.on-navy-muted}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  badge-new:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  badge-new-on-navy:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    typography: "{typography.board-status}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  whats-new:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.banner}"
    padding: "4px 16px"
  input-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "44px"
  message-from-me:
    backgroundColor: "{colors.paper-mine}"
    textColor: "{colors.ink}"
    rounded: "{rounded.banner}"
    padding: "10px 14px"
  message-from-them:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.banner}"
    padding: "10px 14px"
  draft-note:
    backgroundColor: "{colors.paper-mine}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "4px 14px"
  notice:
    backgroundColor: "{colors.notice-bg}"
    textColor: "{colors.notice-fg}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  error:
    backgroundColor: "{colors.error-bg}"
    textColor: "{colors.error-fg}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  offline-banner:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.banner}"
    padding: "10px 14px"
  thumb-bar:
    backgroundColor: "{colors.navy}"
    padding: "12px 16px"
---

# Design System: na collabo

## Overview

**Creative North Star: "Le tableau des départs"**

Chaque demande se lit comme un départ en gare : son titre, l'heure prévue, son état, d'un coup d'œil et à sa place dans une colonne alignée. Le sol est bleu nuit, comme le fond d'un panneau d'affichage, et porte en haut de chaque page la marque « na collabo. ». Tout ce qui se lit ou s'écrit vient s'y poser sur des panneaux blancs. Le jaune ne marque que trois choses : l'action principale, le point du logo et le champ où l'on écrit.

L'app est en mode Operate : la clarté prime sur l'expression. La personnalité tient dans trois choses : le contraste nuit et blanc, la condensée en capitales espacées des cases de statut et des en-têtes de colonnes, et un seul mouvement, la case de statut qui bascule comme une palette quand elle a changé depuis la dernière visite. La densité reste faible : une colonne de 720 px au plus, un panneau par projet, trois colonnes (Tâche · Pour le · Statut), une ligne de suivi sous chaque tâche. Ce n'est pas un outil de projet : ni filtres, ni colonnes de statut à la kanban, ni cartes empilées sur fond clair.

Le fil d'échanges garde deux voix : Annette (« Toi ») à droite sur un papier bleuté, Orderic à gauche sur blanc cerné. Tout ce qui vient de Linear et n'a pas de sens pour Annette (identifiant, signature technique, markdown brut) est traduit ou retiré à l'affichage.

**Key Characteristics:**
- Bleu nuit ≈60 % (sol, en-tête, bandeau des nouvelles), blanc ≈30 % (panneaux de lecture et de saisie), jaune ≈10 % (action principale, point du logo, focus des champs, rien d'autre).
- Trois polices : Space Grotesk pour le nom et les titres, Inter pour l'interface, Barlow Semi Condensed pour le vocabulaire du tableau (statuts, en-têtes de colonnes, dates).
- La marque sur toutes les pages : l'icône aux deux bulles (36 px) et « na collabo. » en minuscules, le point final en jaune.
- Des lignes alignées sur une grille à trois colonnes, séparées par des filets fins.
- Plat : aucune ombre, aucun dégradé ; la profondeur vient du blanc posé sur le bleu nuit.
- Un seul mouvement signature, la bascule du statut, coupé sous `prefers-reduced-motion`.

## Colors

Une nuit de gare, des panneaux blancs et un seul point jaune.

### Primary
- **Jaune du point** (#ffc72c) : la couleur de la marque, à trois usages seulement. Il remplit le bouton principal (« + Confier une tâche », « Confier à Orderic », « Envoyer à Orderic », « Entrer », « Réessayer »), texte bleu nuit dessus ; il colore le point final de « na collabo. » ; il trace l'anneau de focus des champs, des zones de texte, des listes et des tuiles de choix. Survol du bouton : #ffd45e.

### Neutral
- **Bleu nuit** (#0e1a3a) : le sol de toutes les pages, la couleur du thème et du manifeste, la barre du pouce, et l'encre du texte dans les panneaux (même valeur, rôle `ink`). Aussi le fond des cases « Reçue » et « Prévue », de la puce « Nouveau » dans un panneau et le cadre du statut qui vient de changer.
- **Bleu nuit relevé** (#16244d) : le bandeau « Ce qui a bougé », le bandeau hors ligne, l'annonce « tout est marqué comme vu », les squelettes de chargement, et les cases closes (« Terminée », « Annulée »).
- **Filet de nuit** (#2a3760) : les bordures et séparateurs sur bleu nuit (bandeau des nouvelles, barre du pouce).
- **Texte sur nuit** (#ffffff) et **texte discret sur nuit** (#a9b4cf, 8,9:1 sur bleu nuit, 7,9:1 sur bleu nuit relevé) : nom de l'app, titre « Ce qui a bougé », chapeau, méta, liens secondaires hors panneau, contour du bandeau hors ligne, sélection du texte hors panneau.
- **Panneau blanc** (#ffffff) : tout ce qui se lit ou s'écrit (panneaux de projet, fil d'échanges, formulaires, aide des statuts, confirmation de déconnexion).
- **Gris ardoise** (#5b6785, 5,7:1 sur blanc) : méta, aides, en-têtes de colonnes, liens secondaires dans un panneau.
- **Filet** (#dfe4ee) sous les en-têtes de colonnes et au-dessus du repli ; **filet doux** (#eef1f6) entre deux lignes du tableau.
- **Papier d'Annette** (#eef2f8) : ses messages, le bandeau de brouillon, le choix coché, le code en ligne ; ses messages portent un contour #dfe4ee, ceux d'Orderic un contour #c9d1df.
- **Contour de champ** (#7d889c, ≥ 3:1 sur blanc) : bordure des champs, des choix et du bouton discret. Survol et focus : bleu nuit.

### Statuts
Des cases pleines, comme sur un tableau d'affichage, toujours accompagnées de leur libellé :
- **Reçue**, **Prévue** : bleu nuit, lettres blanches.
- **En cours** : bleu pâle (#dce4f7), lettres bleu nuit. La seule case claire : ce qui avance se voit. Le même bleu pâle sert à la sélection du texte dans un panneau.
- **Terminée**, **Annulée** : bleu nuit relevé, lettres #a9b4cf. Éteintes, comme un départ passé.
- **Échéance passée** : la date reste en bleu nuit, en demi-gras (600), et la ligne de suivi dit « C'est passé ». Jamais de rouge : l'échéance est le souhait d'Annette, pas une faute d'Orderic.

### Messages
- **Confirmation** : fond #dff3e8, texte #0e3b24 (« « Affiche… » est bien arrivée »).
- **Erreur** : fond #fde4e4, texte #7a1010. Le rouge #b3261e est réservé aux erreurs de saisie (bordure et message sous le champ).

### Named Rules
**The Strict Yellow Rule.** Le jaune n'a que trois usages : le fond du bouton principal (texte bleu nuit), le point final de « na collabo. » et l'anneau de focus des champs. Rien d'autre : ni titre, ni puce, ni cadre, ni bordure de bandeau, ni sélection de texte. Un seul bouton jaune plein par écran.

**The Three Focus Rule.** Anneau de focus de 3 px : blanc sur bleu nuit, bleu nuit dans les panneaux blancs (la variable `--focus` est redéfinie par le panneau), décalés de 2 px ; jaune autour des champs, décalé de 1 px, le contour du champ passant au bleu nuit pour rester lisible sur blanc.

## Typography

**Display Font:** Space Grotesk 700 (avec Inter, system-ui, sans-serif), chargée par next/font : le nom de l'app et les titres.
**Body Font:** Inter (avec system-ui, -apple-system, sans-serif), 400 à 700, chargée par next/font.
**Board Font:** Barlow Semi Condensed (avec Arial Narrow, system-ui), 500 et 600.

**Character:** une grotesque géométrique et franche pour la marque et les titres, une sans-serif neutre pour lire et écrire, une condensée de signalétique pour ce qui s'affiche sur le tableau. La condensée ne porte jamais une phrase.

### Hierarchy
- **Brand** (Space Grotesk 700, 1.25rem, 1, -0.02em) : « na collabo. » en minuscules dans l'en-tête de chaque page, à droite de l'icône de 36 px, le point final en jaune. Les titres d'onglet finissent par « · na collabo ».
- **Headline** (Space Grotesk 700, 1.5rem, 1.25, -0.015em, `balance`) : le titre de page (« Nos tâches », « Confier une tâche ») et le titre d'une tâche. Suivi d'un chapeau en texte discret (« Ce qu'on fait ensemble, et où ça en est. »).
- **Title** (Space Grotesk 700, 1.0625rem, 1.35, -0.01em) : le nom du projet tel qu'Orderic l'écrit, « Échanges ». Casse normale.
- **Body** (Inter 400, 16px, 1.5) : texte courant, description, messages. Paragraphes, aides et méta en `text-wrap: pretty` ; heures insécables.
- **Label** (Inter 600, 16px) : libellés de formulaire, titre d'une ligne du tableau ; texte des boutons en 700.
- **Meta** (Inter 400, 0.9375rem) : ligne de suivi, heures, référence NOR.
- **Board status** (600, 0.875rem, 0.08em, capitales) : libellé des cases de statut et des puces « Nouveau ».
- **Board heading** (600, 0.9375rem, 0.12em, capitales, blanc sur nuit) : le titre « Ce qui a bougé ». Le séparateur « Nouveau depuis ta dernière visite » du fil en est la variante sur blanc (0.875rem, 0.1em, bleu nuit, entre deux filets de 2 px).
- **Board columns** (600, 0.75rem, 0.12em, capitales, gris ardoise) : les en-têtes Tâche · Pour le · Statut, masqués au lecteur d'écran.
- **Board date** (500, 1rem, 0.02em, chiffres tabulaires, casse normale) : la colonne « Pour le » (« 20 déc. », « — » sans échéance) ; 0.9375rem sous 600 px.

### Named Rules
**The Board Vocabulary Rule.** La condensée en capitales espacées est réservée à ce que montrerait un panneau de gare : cases de statut, en-têtes de colonnes, titre du bandeau des nouvelles. Les dates gardent la condensée mais en casse normale. Les noms de projet et les titres de tâche restent en Space Grotesk ou en Inter, casse normale.

**The Lowercase Name Rule.** Le nom s'écrit toujours « na collabo », en minuscules ; dans l'en-tête il prend un point final jaune, dans un titre d'onglet il vient après « · ». Space Grotesk ne sert qu'au nom et aux titres, jamais au texte courant.

**The 16px Floor Rule.** Le texte qu'Annette lit ou saisit ne descend jamais sous 16 px. Seules la méta (15 px), les cases de statut (14 px) et les en-têtes de colonnes décoratifs (12 px, masqués au lecteur d'écran) descendent en dessous, et jamais pour une consigne, une erreur, un auteur de message ou une action.

## Layout

Une seule colonne centrée de 720 px au plus. En haut, l'en-tête de marque (16 px au-dessus et sur les côtés, lien de 44 px vers l'accueil, icône et nom espacés de 10 px), puis la page (12 px sous l'en-tête, 16 px sur les côtés, 64 px en bas). Un seul point de rupture, 600 px.

- **En-tête de marque** : sur toutes les pages, sans barre ni fond propre, posé sur le bleu nuit ; il ramène à l'accueil (« na collabo, retour à nos tâches » au lecteur d'écran).
- **En-tête de page** : sur bleu nuit, le titre à gauche, l'action principale à droite (flex, écart de 12 px), le chapeau dessous.
- **Accueil** : le bandeau « Ce qui a bougé », puis un panneau blanc par projet (16 px entre eux), les projets vivants d'abord.
- **Le tableau** : chaque ligne est une grille `titre | Pour le | Statut` (minmax(0,1fr) 74 px 88 px, écart 10 px ; 64/84 px et 8 px sous 600 px ; 84/108 px et 16 px au-dessus). La ligne de suivi prend toute la largeur dessous. Lignes de 12 px de marge verticale, séparées par le filet doux.
- **Tâche** : retour, titre et statut sur bleu nuit ; le fil et le formulaire de réponse dans un panneau ; la référence NOR et le retour en bas.
- **Formulaires** : toujours dans un panneau blanc, libellé au-dessus du champ (16 px avant, 4 px après), champ pleine largeur.
- **Téléphone (< 600 px)** : l'action principale descend dans une barre fixée en bas, bleu nuit avec filet haut, zone sûre respectée, bouton pleine largeur de 48 px ; la page réserve 100 px en bas.
- **Cibles** : tout ce qui se touche fait au moins 44 px (lien de marque, boutons, champs, liens de retour, « + Confier ici », résumé replié, « Tout marquer comme vu ») ; les choix de projet 48 px.
- **Échelle d'espacement** observée : 4, 8, 10, 12, 16, 20, 24, 32 px.

## Elevation & Depth

Entièrement plat : aucune ombre, aucun dégradé. La profondeur vient du contraste de matière, des panneaux blancs posés sur le bleu nuit, et, sur la nuit, d'un bleu relevé (#16244d) cerné d'un filet #2a3760 pour le bandeau des nouvelles. La barre du pouce se détache par un filet haut, pas par une ombre.

### Named Rules
**The Night and Panel Rule.** Trois niveaux seulement : le sol bleu nuit, le bleu relevé pour ce qui s'annonce sur la nuit, et le panneau blanc pour ce qui se lit. Rien ne flotte au-dessus d'un panneau.

## Shapes

Coins nets mais adoucis, en quatre rayons :
- 6 px pour les cases de statut, les puces et l'anneau de focus d'un lien ;
- 10 px pour tout ce qu'on touche (boutons, champs, choix, bandeaux de message, brouillon, lien de marque) ;
- 12 px pour le bandeau « Ce qui a bougé », le bandeau hors ligne, les bulles du fil et les squelettes ;
- 16 px pour les panneaux blancs.

Les filets font 1 px (2 px pour le séparateur « Nouveau depuis ta dernière visite »). Chaque case de statut porte en son milieu une pliure horizontale de 1 px (blanc à 12 %, bleu nuit à 12 % sur « En cours ») : la lamelle du volet d'affichage. L'icône de l'app est celle de la marque : deux bulles de dialogue sur un carré bleu nuit aux coins arrondis, l'une en contour blanc, l'autre pleine en jaune, qui se chevauchent. Elle sert de favicon, d'icône d'écran d'accueil (180, 192 et 512 px) et de logo dans l'en-tête.

## Components

Le tableau d'abord : aligné, lisible, chaque signal à sa colonne.

### En-tête de marque
- **Style :** l'icône de 36 px puis « na collabo. » en Space Grotesk 700 blanc, le point en jaune ; lien sans soulignement, 44 px de haut, coins de 10 px pour l'anneau de focus blanc.
- **Rôle :** identité et retour à l'accueil, sur toutes les pages. Pas d'autre navigation.

### Buttons
- **Shape :** coins de 10 px, 44 px de haut minimum.
- **Primary :** fond jaune, texte bleu nuit en gras (700), marges de 10 × 18 px. Le libellé nomme l'action et le destinataire (« Confier à Orderic »).
- **Hover / Active :** #ffd45e au survol (transition 150 ms), 1 px vers le bas à l'appui. Focus : anneau blanc sur bleu nuit, bleu nuit dans un panneau.
- **Envoi en cours :** désactivé, opacité 0,65, libellé « Envoi en cours… » ou « Vérification… ».
- **Raccourci :** ⌘/Ctrl + Entrée envoie un formulaire ; l'indication s'affiche seulement avec clavier et souris.
- **Action secondaire :** un lien texte souligné, discret (#a9b4cf sur nuit, gris ardoise dans un panneau), qui s'éclaircit ou fonce au survol. Jamais un second bouton plein.
- **Quiet :** fond blanc, contour #7d889c, texte bleu nuit en gras (600), pour une action à confirmer qui ne doit pas attirer l'œil (« Me déconnecter »).

### Status tile
- **Style :** case pleine en condensée capitale, 6 × 8 px de marge, coins de 6 px, pliure au milieu, sans retour à la ligne. Centrée dans sa colonne du tableau.
- **Placement :** colonne « Statut » de chaque ligne ; sur la page d'une tâche, sous le titre (les cases sombres y gardent un liseré intérieur #a9b4cf), suivie d'une phrase qui l'explique et de « Depuis le 3 décembre. » en méta.
- **Aide :** « Ce que veulent dire les statuts », un `<details>` replié en bas de l'accueil, chaque case suivie d'une phrase sur un panneau blanc.
- **Hors ligne :** « En attente », case blanche cernée de #7d889c ; « Refusé », rouge pâle.

### Board row (une tâche)
- **Contenu :** titre en gras (lien), date « Pour le » en condensée, case de statut ; puis la ligne de suivi en méta, dans cet ordre de priorité : « Envoyée » + « à l'instant » ; « Nouveau » + la nouvelle (courte si déjà racontée dans « Ce qui a bougé ») + l'heure ; « Ton message attend sa réponse · depuis 2 jours » (« Ta relance… » sur une tâche close relancée, qui sort alors du repli) ; « Orderic t'a répondu · heure ». « C'est passé » et « Ajoutée par Orderic » précèdent en bleu nuit (500). Pas d'identifiant Linear.
- **Ordre :** la tâche tout juste confiée, puis les nouveautés, puis ce qui attend une réponse depuis plus de 2 jours, puis les échéances.
- **Interaction :** le lien ne porte que le titre (nom court au lecteur d'écran), étiré sur toute la ligne ; statut, échéance et nouvelle sont lus ensuite via `aria-describedby`, les colonnes visuelles étant masquées. L'anneau de focus bleu nuit entoure la ligne entière. Au survol, le titre se souligne.
- **En-têtes de colonnes :** « Tâche · Pour le · Statut » au-dessus des lignes ouvertes, filet dessous.
- **Repli :** les tâches terminées ou annulées dans un `<details>` natif (« n tâches terminées ou annulées » + puce « n nouveautés »), ouvert s'il contient du neuf. Projet vide : « Rien en cours ici pour l'instant. Confier une tâche dans ce projet ».

### Signature : la bascule du statut
La case dont le statut a changé depuis la dernière visite porte un cadre bleu nuit de 2 px (décalé de 2 px) et bascule une fois sur son axe horizontal, comme une palette du tableau : 700 ms, `cubic-bezier(.16, 1, .3, 1)`, après 250 ms, perspective 200 px, rotation jusqu'à -90° puis retour. Ce cadre remplace la puce « Nouveau » sur la ligne (un seul signal). Sous `prefers-reduced-motion`, aucune animation ni transition, le cadre reste.

### Ce qui a bougé
- **Style :** bandeau bleu nuit relevé, filet #2a3760, coins de 12 px, titre blanc en condensée capitale ; 3 lignes au plus, séparées par le filet de nuit ; un pied avec « Et n autres tâches, marquées « Nouveau » plus bas » et « Tout marquer comme vu » (annoncé, rattrapable 8 secondes).
- **Ligne :** la phrase en gras sur 2 lignes au plus (« Orderic t'a répondu sur « Affiche… » »), l'extrait cité, l'heure en texte discret (plus le statut avec sa propre heure si besoin). Le lien porte la phrase, étiré sur toute la ligne, anneau blanc.
- **Vide :** une phrase en méta dans un cadre de filet de nuit : « Rien de neuf pour l'instant. Quand Orderic avance sur une tâche ou te répond, tu le verras ici, en haut. »

### Chips : « Nouveau » / « Envoyée »
- **Style :** même forme que la case de statut. Dans un panneau, bleu nuit à lettres blanches ; sur bleu nuit, inversée (blanc à lettres bleu nuit). Plus petite dans la ligne de suivi (0.8125rem, 4 × 6 px).
- **État :** disparaît dès qu'Annette ouvre la tâche ou touche « Tout marquer comme vu ».

### Inputs / Fields
- **Style :** pleine largeur, fond blanc, contour 1 px #7d889c, coins de 10 px, marges de 10 × 12 px, 16 px, 44 px de haut ; `color-scheme: light` dans un sol sombre. Zone de texte : 120 px minimum, redimensionnable verticalement.
- **Libellé :** au-dessus, en gras ; « (facultatif) » en gris ardoise ; aide permanente sous le libellé quand une règle doit être connue.
- **Hover / Focus :** contour bleu nuit au survol ; au focus, contour bleu nuit et anneau jaune de 3 px décalé de 1 px (The Three Focus Rule).
- **Erreur :** contour rouge et message rouge en gras sous le champ (`aria-invalid`, `aria-describedby`), focus sur le premier champ fautif. Un bandeau d'erreur en tête seulement pour une panne. La saisie n'est jamais effacée.
- **Choix du projet :** jusqu'à 4 projets, des boutons radio visibles en tuiles de 48 px (contour bleu nuit, fond papier d'Annette et gras pour le choix fait ; au focus, toute la tuile prend l'anneau jaune) ; au-delà, une liste déroulante.
- **Code d'accès :** champ et bouton « Afficher » côte à côte, même contour.
- **Brouillon :** gardé sur l'appareil ; au retour, un bandeau papier d'Annette « On a gardé ton brouillon. Effacer », « Effacer » à droite, rattrapable 8 secondes.

### Message (fil d'échanges)
- **Deux voix :** « Toi » à droite sur papier d'Annette (contour #dfe4ee), « Orderic » à gauche sur blanc (contour #c9d1df), 88 % de la largeur au plus, coins de 12 px, marges de 10 × 14 px.
- **En-tête :** l'auteur en gras, le sens en discret (« Toi → Orderic », « Orderic → toi »), puis « aujourd'hui à 14 h 05 ».
- **Ouverture :** la demande elle-même ouvre le fil (« Toi → Orderic · la demande… ») ; pour une tâche d'Orderic, « Orderic · la note de départ ».
- **Reprise :** le séparateur « Nouveau depuis ta dernière visite » précède le premier message non lu, et la page s'y place.
- **Attente :** sous le dernier message d'Annette d'une tâche ouverte, en méta alignée à droite : « Pas encore de réponse d'Orderic, depuis 3 heures. »
- **En attente d'envoi :** hors ligne, le message gardé s'affiche en contour pointillé #7d889c avec la case « En attente ».
- **Corps :** markdown rendu, liens en bleu nuit (500) ; une adresse collée s'affiche raccourcie.

### Notices
- **Style :** bandeau à coins de 10 px, 10 × 14 px, 12 px au-dessus et en dessous ; vert pour une confirmation, rouge pour une erreur, `role="status"` pour la confirmation.
- **Hors ligne :** bandeau bleu nuit relevé, contour #a9b4cf, coins de 12 px, texte blanc, `role="status"`.

### Navigation
- Pas de barre de navigation : l'en-tête de marque ramène à l'accueil ; « ← Nos tâches » en lien discret souligné en haut d'une page, « ← Revenir à nos tâches » en bas ; « Se déconnecter » en bas de l'accueil ouvre un panneau de confirmation (« Me déconnecter » en quiet, « Rester ici »).

### Chargement
Des squelettes bleu nuit relevé (coins de 12 px, 16 px pour un bloc) qui pulsent en 1,4 s ; immobiles sous `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** garder les proportions bleu nuit ≈60 %, blanc ≈30 %, jaune ≈10 % (The Strict Yellow Rule).
- **Do** ouvrir chaque page sur l'en-tête de marque : icône de 36 px et « na collabo. » en Space Grotesk, point final jaune (The Lowercase Name Rule).
- **Do** poser tout ce qui se lit ou s'écrit (listes de tâches, fil, formulaires) sur un panneau blanc de 16 px de rayon.
- **Do** aligner chaque tâche sur la grille titre · Pour le · Statut, et accompagner chaque case de statut de son libellé en clair.
- **Do** réserver la condensée en capitales aux statuts, en-têtes de colonnes et titre du bandeau ; dates en condensée casse normale (The Board Vocabulary Rule).
- **Do** utiliser le lien étiré : un nom court (le titre ou la phrase), une zone cliquable sur toute la ligne, l'anneau de focus autour de la ligne.
- **Do** passer le focus au blanc sur bleu nuit, au bleu nuit dans les panneaux et au jaune sur les champs, contour du champ en bleu nuit (The Three Focus Rule).
- **Do** donner 44 px à toute cible tactile et 48 px au bouton de la barre du pouce.
- **Do** couper toute animation et transition sous `prefers-reduced-motion` ; le cadre bleu nuit du statut changé reste.
- **Do** écrire au moins à 16 px tout ce qu'Annette lit ou saisit (The 16px Floor Rule).
- **Do** traduire tout ce qui vient de Linear : statuts en mots d'Annette (Reçue, Prévue, En cours, Terminée, Annulée), dates en toutes lettres, markdown rendu, signature retirée.
- **Do** tutoyer, nommer le destinataire dans les actions (« Confier à Orderic ») et choisir des formulations neutres en genre.

### Don't:
- **Don't** employer le jaune hors de ses trois usages (bouton principal, point du logo, focus des champs) : ni titre, ni puce, ni cadre, ni bordure, ni sélection, et jamais en texte sur blanc.
- **Don't** écrire le nom autrement qu'en minuscules (« na collabo »), ni poser le logo horizontal (texte blanc) ailleurs que sur bleu nuit.
- **Don't** ajouter d'ombres, de dégradés ou de couche au-dessus des panneaux.
- **Don't** écrire une échéance passée en rouge ou avec « en retard ».
- **Don't** mettre en capitales un nom de projet, un titre de tâche ou une phrase.
- **Don't** transformer le tableau en kanban, en colonnes de statut ou en écran à filtres, ni revenir à des cartes empilées sur fond clair.
- **Don't** mettre deux boutons jaunes pleins sur un même écran, ni doubler un signal (cadre du statut changé et puce « Nouveau » sur la même ligne).
- **Don't** montrer le vocabulaire de Linear (ticket, issue, identifiant ailleurs que dans la référence de bas de page).
