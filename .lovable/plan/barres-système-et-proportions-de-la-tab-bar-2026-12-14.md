# Barres système et proportions de la tab bar

## Constat
- Le header intègre déjà une barre de statut iOS simulée (9:41, réseau, batterie), mais pas dans toutes ses variantes de façon garantie.
- La tab bar n'a pas d'indicateur d'accueil (home indicator) visible : seul un espace vide est réservé. La ligne de flottaison ne correspond donc pas au rendu réel.
- Les libellés de la tab bar sont en 10 px (Medium / SemiBold). Votre capture, ramenée à 390 px, montre des libellés d'environ 13 px, pictogrammes 24 px, libellé actif en gras foncé, inactifs en Regular gris, et un indicateur d'accueil noir centré en bas : nos libellés sont donc trop petits.

## Ce qui change
1. **Composants partagés `StatusBar` et `HomeIndicator` (iOS)**
   - Barre de statut : 54 px de haut (iPhone récent), heure 9:41 en SemiBold 17 px, icônes réseau / wifi / batterie, version claire et foncée selon le fond.
   - Indicateur d'accueil : zone de 34 px, barre noire de 134 × 5 px arrondie, centrée, à 8 px du bas.
   - Purement illustratifs (masqués au lecteur d'écran), jamais une lecture de l'état réel du téléphone.
2. **Header** : toutes les variantes (connecté, pré-connexion, rouge, blanc) intègrent systématiquement la barre de statut ; elle prend la couleur de fond du header.
3. **Tab bar** : intègre l'indicateur d'accueil sous les onglets ; hauteur totale = onglets 49 px + 34 px.
4. **Drawers et barres d'action en bas d'écran** : intègrent aussi l'indicateur d'accueil, pour garder la même ligne de flottaison.
5. **Proportions de la tab bar** : libellés passés à 13 px (interligne 16 px), Regular gris à l'état inactif, SemiBold foncé à l'état actif ; pictogrammes 24 px ; 4 px entre pictogramme et libellé. Audit rapide des autres tailles de texte du header (titre, onglets) par rapport aux captures déjà fournies.
6. **Catalogue `/composants` et maquettes** : headers et tab bars affichés avec leurs barres système à l'échelle 390 px ; suppression des barres système dupliquées dans les maquettes.
7. **Documentation** : règle « header et footer incluent toujours la barre de statut et l'indicateur d'accueil » dans les guides, fiches Header / Tabbar / Drawer, et mémoire du projet ; tests sur la présence des deux éléments et les tailles de texte.

## Point à confirmer
La taille exacte des libellés de la tab bar (13 px estimé d'après la capture) : si la maquette Figma indique une autre valeur, elle sera appliquée via un seul réglage.

## Détails techniques
- Nouveaux fichiers `src/components/ui/LibappStatusBar.tsx` et `LibappHomeIndicator.tsx`, exportés dans `src/index.ts` ; `LibappHeader` et `LibAppDrawer`/`LibappTabbar` les composent, prop `systemBars` (défaut `true`) pour les cas d'intégration dans un vrai appareil.
- Tokens : `--statusbar-height`, `--statusbar-text`, `--home-indicator-height`, `--home-indicator-bar-*`, `--tabbar-label-font-size`, `--tabbar-label-line-height`, `--tabbar-label-weight-*` dans `tokens.css` et `tokens.w3c.json`.
- Remplacement des StatusBar locales (`LibappHeader`, `LibappAppTour`, maquettes).
