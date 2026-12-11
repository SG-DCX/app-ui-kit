# Boutons : largeur et hauteur fixes, nombre de caractères maximum

## Ce qui change (primaire et secondaire)
- **Deux tailles fixes uniquement**, qui ne varient jamais selon le texte :
  - Grande : **248 × 48**
  - Petite : **120 × 36**
- **Suppression de la largeur « ajustée au texte »** : il ne reste aucune option de largeur.
- **Nombre de caractères maximum** par taille, au lieu de couper ou d'élargir le bouton. Valeurs proposées (estimées d'après la place disponible, icône comprise) :
  - Grande : **22 caractères**
  - Petite : **10 caractères**
  Dites-moi si vos valeurs officielles sont différentes.
- Un libellé trop long n'est ni coupé, ni élargi, ni renvoyé à la ligne : il est signalé aux développeurs pendant la conception (avertissement) pour être raccourci.
- Le bouton tertiaire (texte seul + pictogramme) n'est pas concerné.

## Où
- Composant bouton et ses réglages de taille (largeurs fixes 248 et 120, limites de caractères).
- Catalogue, section Button : retrait du cas « largeur ajustée », chaque variante montrée dans ses deux tailles fixes avec un libellé à la longueur maximum.
- Maquettes : vérification que tous les libellés respectent la limite.
- Fiche bouton, guides sur Git, règles du projet et mémoire « boutons ».
- Tests : 248 × 48 et 120 × 36 quels que soient les libellés, absence d'option de largeur, limites de 22 et 10 caractères.

## Détails techniques
- Tokens : `--button-lg-width: 248px` (remplace `--button-lg-max-width`), `--button-sm-width: 120px`, plus `--button-lg-max-chars: 22` et `--button-sm-max-chars: 10` documentés dans `tokens.w3c.json`.
- `LibappButton` : suppression de la prop `width` et du type `ButtonWidth` (retrait de l'export), `w-[var(--button-lg-width)]` / `w-[var(--button-sm-width)]` fixes avec `shrink-0`, `whitespace-nowrap`, sans `truncate`.
- Constantes exportées `BUTTON_MAX_CHARS = { lg: 22, sm: 10 }` ; `console.warn` en développement si le libellé dépasse.
- Vérification Playwright sur `/composants#button` : toutes les mesures égales à 248×48 ou 120×36.
