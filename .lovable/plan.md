# Info-bulle (Tooltips) alignée sur la capture

## Ce qui change à l'écran
- **Haut de la bulle :** le titre (2 lignes max) est à gauche, la croix de fermeture à droite, sur la même ligne. Le compteur « 1/2 » quitte le haut.
- **Milieu :** le texte d'accompagnement gris, 2 lignes max, 8 px sous le titre.
- **Bas de la bulle :** le compteur « 1/2 » (tag gris neutre) à gauche et le bouton rouge « Suivant » (120 × 36) à droite, alignés au centre, 16 px sous le texte.
- **Typographie :** titre Montserrat Bold 16 px (interligne 22), texte Source Sans Pro Regular 16 px (interligne 22) — au lieu de 14 px.
- **Croix :** pictogramme noir en 24 × 24 px (au lieu de 16 px), toujours avec un nom accessible « Fermer l'aide ».
- **Bulle :** largeur 265 px, coins 12 px, fond gris très clair actuel, marges intérieures 16 px, ombre officielle relevée (X 0, Y 2, flou 4, noir 12 %) au lieu d'une ombre générique, sans contour. La flèche garde ses 4 positions (haut, bas, gauche, droite), centrée sur le bord.
- **Catalogue :** les quatre exemples reprennent les textes de la capture (« Le titre peut passer sur deux lignes », « Un texte d'accompagnement qui peut passer sur deux lignes », « 1/2 », « Suivant »).

## Détails techniques
- `src/components/ui/Tooltips.tsx` : nouvelle structure en 3 rangées (header titre + croix, description, footer Tag `variant="neutral"` + `LibappButton` primary sm). API inchangée (`title`, `description`, `stepTag`, `ctaLabel`, `position`, `onNext`, `onClose`, `className`) ; forwardRef et spread des props `div` ajoutés ; `aria-labelledby` sur le titre ; hauteur minimale supprimée (contenu à 2 lignes max).
- Tokens `src/tokens.css` + `src/tokens.w3c.json` : `--tooltip-radius`, `--tooltip-padding`, `--tooltip-shadow` (alias `--shadow-elevated`), `--tooltip-title-font-size/line-height`, `--tooltip-body-font-size/line-height` ; aucune couleur en dur.
- `src/routes/composants.tsx` : textes des 4 cas mis à jour.
- `docs/design-system/Tooltips.md` : anatomie et typographie mises à jour (Bold 16 / Regular 16, tag en bas à gauche).
- Test `src/test/tooltips-layout.test.tsx` : le compteur et le bouton sont dans la rangée du bas, la croix est dans la rangée du titre.
- Vérification Playwright du catalogue (Top et Bottom) avant de conclure.
