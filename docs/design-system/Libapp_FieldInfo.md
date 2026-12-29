# Composant : Libapp_FieldInfo

Aide facultative à côté du libellé d'un champ. Un appui sur le « i » ouvre une bulle. Composant de soutien, utilisé par `LibappInput` et `LibappSearchbar` avec `infoText`.

## Anatomie
- Bouton de 24 × 24 px, pictogramme officiel `info` 16 px, gris `--field-info-icon`.
- Bulle de 265 px (`--field-info-width`), 8 px sous le bouton, alignée à gauche, marges 16 px, arrondi 8 px, texte 14 px. Elle reste à 16 px des bords de l'écran.

## Props
`label` (nom du champ, lu par le lecteur d'écran), `children` (texte de l'aide), attributs de bouton.

## À faire
- Une ou deux phrases : ce qu'il faut saisir, ou où trouver l'information.
- Passer par `infoText` dans un champ plutôt que d'assembler le bouton à la main.

## À éviter
- Une information indispensable : l'écrire sous le champ (`helperText`), toujours visible.
- Une erreur : utiliser l'état d'erreur du champ.
- Un lien ou un bouton dans la bulle.

## Accessibilité
Nom « Information sur » suivi du libellé, ouverture au toucher et au clavier, fermeture par Échap ou en touchant ailleurs, anneau de focus 2 px à 2 px.

```tsx
<LibappInput label="Identifiant" infoText="Les 8 chiffres figurant sur votre relevé." />
```
