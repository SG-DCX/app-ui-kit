# Simplifier les boutons : primaire, secondaire, tertiaire

## Ce qui change pour les designers
- **Deux tailles seulement** pour primaire et secondaire :
  - Grande : 48 px de haut, 240 px de large maximum.
  - Petite : 36 px de haut, 120 px de large.
  - Les tailles intermédiaires actuelles (40 px, 34 px, 24 px) disparaissent.
- **Primaire** : rouge (texte blanc) ou blanc (texte rouge, pour fond sombre).
- **Secondaire** : contour gris foncé (texte gris foncé) ou blanc (contour et texte blancs, pour fond sombre).
- **Tertiaire** : texte seul, sans fond ni contour, en rouge ou en blanc, avec un pictogramme obligatoire à gauche ou à droite.
- **Jamais de bouton désactivé** : les styles grisés restants et leurs tokens sont supprimés.
- Les largeurs pleine largeur (fill) et ajustée (hug) et la troncature sur une ligne restent inchangées.

## Où ça apparaît
- Catalogue `/composants` : section Button refaite (2 tailles x 2 couleurs pour primaire et secondaire, tertiaire rouge et blanc, icône à gauche et à droite, sur fond clair et fond sombre pour les versions blanches).
- Maquettes : remplacement des anciennes tailles (`md`, `sm`, `xs`) et de `primary-alt` par les nouvelles options.

## Détails techniques
- `LibappButton` : `size: 'lg' | 'sm'` (lg = h-48 max-w-240, sm = h-36 w-120) ; `variant: 'primary' | 'secondary' | 'tertiary'` ; nouvelle prop `tone: 'default' | 'inverse'` (rouge/gris foncé vs blanc). Tertiaire : `icon` requis par le typage (union discriminée), `iconPosition` left/right.
- Tokens `tokens.css` + `tokens.w3c.json` : ajout `--button-*-inverse-*`, `--button-sm-width`, hauteurs `--button-lg-height`/`--button-sm-height` ; suppression des tokens `*-disabled`.
- Mise à jour de `Libapp_Button.md`, des guides, `.lovable/design-system.json`, mémoire `design/button-semibold.md`, règle `AGENTS.md`.
- Tests : mise à jour de `button-behavior.test.tsx` (2 tailles, dimensions 240x48 et 120x36, tertiaire avec icône, aucun état désactivé).
- Vérification Playwright du catalogue à 390 px, tests Vitest, commit.
