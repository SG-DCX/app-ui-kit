# Barre d'étapes (ProgressStep) : version mobile

## Ce qui change
- **Couleurs :** segments remplis en prune #9F2D62, segments vides en gris #F4F5F6 (au lieu du rouge et du rose).
- **Ligne sous la barre :**
  - à gauche, une pastille ronde prune avec le numéro de l'étape en blanc, puis le titre de l'étape en gras noir (ex. « 2 Nouveau code ») ;
  - à droite, le compteur d'étapes en gris (ex. « 2/3 »), aligné en bas de la ligne.
- Les segments restent arrondis, de même hauteur, avec le même écart entre eux.

## Où on le voit
- Catalogue `/composants` (les trois cas : 3, 4 et 5 étapes).
- Maquettes Bénéficiaire, Code secret et les deux Simulateurs, sans autre modification.

## Détails techniques
- Tokens : `--progressstep-fill-active` → `--primitive-color-plum-700`, `--progressstep-track-default` → `--primitive-color-grey-100`, nouveaux `--progressstep-badge-size` (32 px), `--progressstep-badge-bg` (prune), `--progressstep-badge-text` (blanc), `--progressstep-counter-text` (`--color-text-secondary`), en CSS et W3C.
- `LibappProgressStep` : pastille numérotée et compteur `{currentStep}/{totalSteps}` (avec `aria-label` « Étape 2 sur 3 »), ref transmise, `className` fusionné. API existante conservée.
- Fiche `Libapp_ProgressStep`, guides, mémoire et test (couleurs des tokens, compteur affiché).
- Contrôle à l'écran du catalogue.
