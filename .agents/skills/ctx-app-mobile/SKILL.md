---
name: "ctx-app-mobile"
description: "À utiliser pour tout écran, parcours ou prototype de l’application mobile bancaire pour les particuliers, ou quand le designer appelle /ctx-app-mobile. Donne le contexte produit, la navigation, les parcours clés et les règles mobiles. Ne pas utiliser pour le site web ni l’outil des conseillers."
metadata:
  lovable-added-by: "Designer DCX"
  lovable-added-at: "2026-12-08"
  lovable-updated-by: "Melissa Azria"
  lovable-updated-at: "2026-12-21"
---

# Règles de design — app mobile bancaire

Contexte : app bancaire mobile, dans l'espace connecté du client. Les écrans simulent une app native iOS. L'information doit être claire, concise et aller à l'essentiel. Ces règles s'appliquent à chaque écran, y compris lors des itérations.

Ces règles sont transverses : elles valent pour tous les projets, avec ou sans design system. Elles ne décrivent pas les composants. Si le projet a un design system (kit LibApp ou autre), réutilise ses composants plutôt que d'en créer, et suis sa documentation pour le détail : variantes, tailles, tokens, pictogrammes, assemblage des écrans. Si elle est plus précise que ce skill sur un composant (par exemple une taille de bouton fixe), c'est elle qui s'applique.

## 1. Mobile-first, iOS en priorité, 390 px, en français

- Cadre de référence : iPhone, 390 px de large, centré à l'écran sur desktop. Hauteur libre, défilement vertical si besoin. iOS est prioritaire car il est le plus représentatif de nos utilisateurs.
- Respecte les conventions iOS : barre d'état, zones de sécurité (safe area, `env(safe-area-inset-*)`), indicateur d'accueil en bas, retour en haut à gauche.
- Grille de 4 colonnes, marges latérales de 16 px minimum, aucun défilement horizontal.
- Tous les textes sont en français (libellés, messages, placeholders, textes alternatifs), avec une typographie française correcte : espaces insécables avant « : ; ! ? », guillemets « ».
- Contenu bancaire réaliste (comptes, opérations, montants au format « 1 234,56 € »), jamais de lorem ipsum.

## 2. Accessibilité (RAAM 1.1, WCAG 2.2 AA)

- Contraste du texte ≥ 4,5:1 (3:1 pour le texte large ≥ 24 px ou ≥ 18,66 px gras, et pour les icônes et bordures de composants, contour des champs compris).
- Cibles tactiles ≥ 24 × 24 px, avec un espacement suffisant entre elles.
- Jamais la couleur seule pour un statut : toujours une icône, un texte ou une forme en plus.
- Chaque bouton-icône, image porteuse de sens et champ a un libellé accessible (`aria-label`, `<label>`). Les images décoratives sont masquées (`aria-hidden`, `alt=""`).
- Chaque élément interactif restitue son rôle et son état (sélectionné, ouvert, coché).
- Les champs ont un libellé visible (pas seulement un placeholder) et indiquent le format attendu. Les erreurs sont en texte et reliées au champ (`aria-describedby`, `aria-invalid`).
- Ordre de lecture et de focus logique, focus visible, pas de piège au focus dans les panneaux et les modales.
- Les titres restent balisés comme titres pour le lecteur d'écran, mais avec des styles natifs (voir Typographie).
- La mise en page tient quand l'utilisateur agrandit le texte, en portrait comme en paysage.
- Toute action par balayage (carrousel, fermeture) a une alternative par simple appui.
- Aucun contenu n'avance automatiquement sans moyen de le mettre en pause.

## 3. Style sobre, rassurant et expert

- Une seule couleur d'accent, réservée aux éléments interactifs et à l'action principale.
- Palette neutre (blancs, gris doux, texte foncé). Couleurs sémantiques discrètes uniquement pour les statuts : succès, info, alerte, erreur.
- Espacements généreux, coins légèrement arrondis, peu d'ombres.

### Typographie native

- Pas de logique H1/H2/H3 type web : utilise des styles de texte natifs (titre d'écran, titre de section, corps, légende).
- Titres plus petits qu'en web : l'utilisateur est dans son espace connecté et sait où il est. Le titre situe, le contenu informe.
- Corps de texte ≥ 16 px. La hiérarchie passe par la graisse et l'espacement plutôt que par de grandes tailles.

### Ton

- Nous sommes des experts bancaires : ton clair, précis, direct et rassurant. On va à l'essentiel.
- Phrases courtes, une idée par phrase, pas de formules superflues ni d'urgence artificielle.
- Vocabulaire bancaire juste, expliqué seulement si le terme n'est pas courant pour un client.

### Icônes

- Toujours des icônes filaires (outline), prises dans la librairie d'icônes du projet. N'en dessine pas et n'en mélange pas d'autres styles.
- Seule exception : dans la TabBar, l'icône de l'onglet actif passe en version pleine (filled), en plus du changement de couleur et du libellé.

## 4. Boutons et action principale

- Une seule action principale par écran, en bouton plein de la couleur d'accent.
- Boutons placés en bas de l'écran (zone du pouce), en pleine largeur (moins les marges) dès que possible, sauf si le design system du projet impose une taille de bouton fixe.
- Jamais deux boutons côte à côte. S'il y a plusieurs actions, empile-les verticalement : l'action principale en premier, puis les actions secondaires plus discrètes (bouton contour ou lien texte). Seule exception : le cas particulier d'une barre d'action sticky.
- Libellé concis, jamais tronqué, qui dit ce que l'utilisateur va trouver ou obtenir (« Voir mes opérations », « Valider le virement »). Jamais « OK » ou « Continuer » seul quand on peut être plus précis.

### Pas de bouton désactivé

- Aucun bouton n'est jamais à l'état disabled : un bouton grisé n'explique pas ce qui bloque.
- Le bouton reste toujours actif. Si l'utilisateur appuie alors qu'il ne peut pas encore passer à la suite, affiche un message d'erreur qui dit ce qui ne va pas et comment le corriger :
  - une erreur sous chaque champ concerné, en texte + icône ;
  - le focus est déplacé sur le premier champ en erreur, et la page défile jusqu'à lui ;
  - si l'erreur ne concerne pas un champ précis, un toaster d'erreur.

### Bouton de validation au-dessus du clavier (obligatoire)

Dès qu'un écran comporte un champ de saisie, le bouton de validation reste toujours visible juste au-dessus du clavier quand celui-ci est ouvert :

- Bouton ancré en bas de l'écran (barre fixe), qui remonte avec le clavier. Il n'est jamais masqué ni repoussé hors de vue.
- Le contenu défile au-dessus de cette barre, et le champ actif reste visible.
- Le bouton garde sa hauteur et ses marges, avec une séparation légère (bordure ou fond) avec le contenu.
- Implémentation : position fixe calée sur `window.visualViewport` (hauteur et offset) et `env(safe-area-inset-bottom)`.

## 5. Toasters

- Les toasters arrivent par le bas de l'écran, au-dessus de la barre d'action ou de la TabBar, sans jamais les masquer.
- Plusieurs statuts (succès, info, alerte, erreur), chacun avec son icône filaire et un texte court.
- Annoncés au lecteur d'écran sans déplacer le focus (`role="status"`, ou `role="alert"` pour une erreur). Ils restent affichés assez longtemps pour être lus, ou jusqu'à fermeture pour une erreur.
- Une information critique ou une erreur de champ ne passe jamais uniquement par un toaster : elle reste visible dans l'écran.

## 6. États vide, chargement et erreur

Pour chaque écran qui affiche des données ou dépend d'une action, prévois toujours :

- État vide : explication courte + icône filaire sobre + action pour en sortir.
- État de chargement : squelettes (skeletons) ou indicateur, annoncé au lecteur d'écran (`aria-busy`).
- État d'erreur : message clair disant ce qui s'est passé et ce que l'utilisateur peut faire, avec une action pour réessayer. Pas de code technique seul ni de formule alarmante ; ce que l'utilisateur a déjà saisi est conservé.
