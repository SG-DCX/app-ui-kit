# Catalogue des composants en taille réelle (board 390 px)

## Constat
Le catalogue est enfermé dans un cadre mobile de 390 px avec 16 px de marge intérieure : les composants pleine largeur (header, tab bar, onglets, bannières Revive, drawer) s'affichent en 334 px au lieu de 390, et tout paraît plus petit et serré.

## Ce qui change sur la page Composants
1. **Plus de faux téléphone.** La page devient un board de bureau sur toute la largeur de l'écran, fond gris clair du kit.
2. **Navigation claire.** Colonne de gauche fixe avec la liste des 32 composants, classés par famille, et un champ de recherche qui filtre la liste. Un clic fait défiler jusqu'au composant.
   - Actions : Button, ButtonIcon, ButtonLink
   - Saisie : Input, Searchbar, Checkbox, Interrupteur système, Secretcode
   - Navigation : Header, Tabs, Tabbar, Carousseldot, ProgressStep, ProgressBar
   - Contenus : Title, Tile, GroupTile, Widget, CBDetail, AmountTile, OptionCard, Quickaccess, Gauge
   - Revive : ReviveHome, ReviveHomeOffers, ReviveCategory
   - Retours et superpositions : MessageInfo, Tag, Tooltips, Toaster, Modal, AppTour, Drawer
3. **Planches à l'échelle 1:1.** Chaque cas est posé sur une planche blanche de **390 px exactement**, sans marge ajoutée par le catalogue, étiquetée (« Header / home-tabs — 390 px »). Le header, la tab bar, les onglets et les bannières font donc leur vraie largeur de 390 px. Les composants non pleine largeur (bouton, tag, champ…) sont placés dans la planche avec les 16 px de marge écran réels, pour voir leur rendu exact dans un écran.
4. **Planches côte à côte.** Les variantes d'un composant s'alignent en grille de planches (retour à la ligne automatique selon la largeur de l'écran), pour comparer d'un coup d'œil.
5. **Autres tailles d'écran.** En haut de la page, un sélecteur de largeur : **320 px** (petit téléphone, iPhone SE), **390 px** (référence, par défaut), **430 px** (grand téléphone, iPhone Pro Max), et un mode « Comparer » qui affiche chaque cas des composants pleine largeur (Header, Tabs, Tabbar, Revive, Widget, Drawer, Modal) dans les trois largeurs côte à côte. On voit ainsi que les onglets se répartissent, que les boutons gardent leur taille fixe (248 × 48 / 120 × 36) et comment le header s'étire ou se resserre.
6. **Superpositions** (Modal, Drawer, AppTour, Toaster) : aperçu dans une planche 390 × hauteur d'écran, plus le bouton pour les ouvrir en vrai.
7. Chaque composant garde son lien vers sa fiche de documentation.

## Hors périmètre
Les composants eux-mêmes ne changent pas ; seules la présentation du catalogue et les largeurs d'aperçu changent. Les maquettes gardent leur cadre 390 px.

## Détails techniques
- `src/routes/composants.tsx` : retrait de `MobileFrame` ; layout `grid-cols-[240px_1fr]` avec sidebar sticky + `LibappSearchbar` filtrant `SECTIONS` groupées.
- Nouveau helper `Artboard({ label, width, children, bg })` : `style={{ width }}`, `shrink-0`, sans padding par défaut ; option `inset` (px-4) pour les composants non pleine largeur. Remplace `Case` (et `fullWidth`/`-mx-4`).
- État `viewport: 320 | 390 | 430 | "compare"` en haut de page (contrôle segmenté via les Tabs du kit) ; les sections pleine largeur rendent 1 ou 3 artboards.
- Composants qui plafonnent à `max-w-[390px]`/`--header-width` : en 430 px ils restent à 390 et la planche le montre (à signaler si c'est un défaut à corriger).
- Vérification Playwright à 1280 px : header mesuré à 390 px, puis 320 et 430 ; captures.
- Règle `AGENTS.md`/mémoire : le catalogue présente les composants à l'échelle 1:1 sur planches 390 px.
