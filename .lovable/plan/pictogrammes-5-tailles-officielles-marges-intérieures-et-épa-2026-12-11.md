# Pictogrammes : 5 tailles officielles, marges intérieures et épaisseurs de trait

## Règle à appliquer

| Taille | Marge intérieure | Zone utile | Épaisseur de trait |
|---|---|---|---|
| 16 px | 1 px | 14 px | 1,2 px |
| 24 px | 1,5 px | 21 px | 1,5 px |
| 32 px | 2 px | 28 px | 1,8 px |
| 48 px | 3 px | 42 px | 2,1 px |
| 64 px | 4 px | 56 px | 2,4 px |

- Le pictogramme est centré horizontalement et verticalement dans la zone utile.
- Il occupe 100 % de la zone utile en largeur ou en hauteur, selon sa forme (le côté le plus long touche la marge).
- Le trait garde l'épaisseur de la taille affichée : il n'est pas simplement réduit ou agrandi avec le dessin.
- Seules ces 5 tailles sont autorisées.

## Ce qui change pour les designers

- Les 70 pictogrammes sont recadrés : plus de vide supplémentaire autour du dessin, au-delà de la marge officielle.
- En 16, 24, 32 et 48 px, les traits gardent les épaisseurs du tableau (aujourd'hui, ils s'amincissent proportionnellement).
- Les logos Carbo et Banxup sont recadrés de la même façon, mais leur dessin et leurs couleurs ne changent pas (pas de trait à ajuster).
- La galerie `/icones` montre chaque pictogramme dans les 5 tailles, avec la zone utile visible en option, pour vérifier l'alignement.
- Les maquettes et composants qui utilisent une taille non officielle (20 px par exemple) passent à la taille officielle la plus proche.
- Les pictogrammes de la barre d'onglets ne sont pas touchés : ils suivent leur propre spécification.

## Détails techniques

- Les SVG actuels sont des contours remplis en viewBox 64, avec un trait intégré de 2,4 px. Un script (shapely) recalcule une version par taille : il retrouve l'axe du trait, refait l'épaisseur cible convertie à l'échelle 64 (par exemple 1,2 px en 16 px = 4,8 unités), puis place la boîte englobante dans la zone utile en la centrant.
- Sortie : `src/components/icons/svg/{16,24,32,48,64}/<nom>.svg` ; `AppIcon` prend `size: 16 | 24 | 32 | 48 | 64` et charge la variante correspondante. Le type refuse les autres valeurs.
- Tokens `--icon-size-*`, `--icon-padding-*` et `--icon-stroke-*` dans `tokens.css` et `tokens.w3c.json`.
- Mise à jour de `Icones_App.md`, des guides, de `AGENTS.md` et de la mémoire `design/app-icons.md`.
- Test : chaque variante respecte sa marge (avec une tolérance de 0,1 px) et touche la zone utile sur au moins un axe ; les tailles hors liste sont rejetées.
- Contrôle visuel Playwright dans la galerie pour un échantillon de pictogrammes ; les formes très fines dont le contour serait altéré seront signalées une par une.
