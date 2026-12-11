# Flèches des boutons : espacement de 4 px avec le texte

## Ce qui change

- Lorsque l'icône d'un bouton ou d'un lien est une flèche ou un chevron, à gauche ou à droite, elle mesure 16 px et se trouve à 4 px du texte.
- Les autres pictogrammes (par exemple l'icône d'envoi) gardent leur taille et leur espacement actuels, soit 8 px.
- La règle s'applique aux liens (ButtonLink) et à tous les boutons : primaire, secondaire et tertiaire.
- Concrètement, « Informations légales › » dans les maquettes Menu et Jauge et dans le catalogue a son chevron collé au texte, à 4 px.
- Le catalogue montre, côte à côte, une flèche (4 px) et un pictogramme (8 px), à gauche et à droite.

## Détails techniques

- Nouvelle prop `iconType: 'pictogram' | 'arrow'` (par défaut `pictogram`) sur `LibappButtonLink` et `LibappButton`. Avec `arrow`, la boîte de l'icône passe à 16 × 16 au lieu de 24 et l'espacement passe à `--button-arrow-gap`.
- Tokens `--button-arrow-gap: 4px`, `--button-arrow-size: 16px` et `--button-icon-gap: 8px`, dans `tokens.css` et `tokens.w3c.json`.
- Les usages de chevrons dans les maquettes et le catalogue passent à `iconType="arrow"`.
- Mise à jour des fiches `Libapp_ButtonLink.md` et `Libapp_Button.md`, des guides et de la mémoire boutons.
- Test : avec `iconType="arrow"`, l'espacement utilise le token de 4 px et la boîte de l'icône fait 16 px ; sinon, l'espacement reste celui de 8 px.
