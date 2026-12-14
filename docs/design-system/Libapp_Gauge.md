# Composant : Libapp_Gauge

Jauge « Bienvenue » du premier écran avant connexion — **son seul usage aujourd'hui**.

## Anatomie
- Arc de 210° ouvert vers le bas, 340 px de large max., trait 16 px aux bouts arrondis (`--gauge-width`, `--gauge-stroke`).
- Progression en vert succès (`--gauge-fill`), piste gris très clair (`--gauge-track`).
- Au centre : « Bienvenue » Montserrat Bold 24 px ; montant Montserrat Bold 32 px suivi de l'œil (24 px, gris) ; phrase Source Sans Pro Regular 14 px grise « Soit N% du seuil max. configuré », calculée depuis `value`.

## Props
`value` (0–100), `amount` (formaté), `title`, `caption`, `label`, `hidden`, `onToggleHidden`, `className`.

## Accessibilité
`role="meter"` avec valeur annoncée ; bouton œil nommé « Masquer le solde » / « Afficher le solde », `aria-pressed`. Solde masqué : « **** € ».

## Exemple
```tsx
<LibappGauge value={56} amount="2 345,56 €" hidden={!show} onToggleHidden={() => setShow(!show)} />
```

## À éviter
Recomposer le texte autour d'un arc nu ; utiliser la jauge ailleurs qu'avant connexion sans validation DCX.
