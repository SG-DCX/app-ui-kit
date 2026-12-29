# Composant : Libapp_Jauge

Jauge « Bienvenue » du premier écran avant connexion — **son seul usage aujourd'hui**.

## Anatomie
- Arc de 210° ouvert vers le bas, 340 px de large max., trait 16 px aux bouts arrondis (`--jauge-width`, `--jauge-stroke`).
- Progression en vert succès (`--jauge-fill`), piste gris très clair (`--jauge-track`).
- Au centre : « Bienvenue » Montserrat Bold 24 px ; montant Montserrat Bold 32 px suivi de l'œil (24 px, gris) ; phrase Source Sans Pro Regular 14 px grise « Soit N% du seuil max. configuré », calculée depuis `value`.
- Le titre, la rangée solde + œil et la légende partagent le même axe central. Le montant invisible ne réserve aucune largeur lorsque le solde est masqué : les étoiles, le symbole € et l'œil restent groupés et centrés comme sur la référence.

- La jauge s'arrête à 100 % : elle ne montre pas de dépassement du seuil.
- Interlignes en tokens sémantiques : titre 24/32 (`--line-height-32`), montant 32/40 (`--line-height-40`), phrase 14/22 (`--line-height-22`).

## Props
`value` (0–100), `amount` (formaté), `title`, `caption`, `label`, `hidden`, `onToggleHidden`, `className`.

## Accessibilité
`role="meter"` avec valeur annoncée ; bouton œil nommé « Masquer le solde » / « Afficher le solde », `aria-pressed`. Solde masqué : « **** € », étoiles centrées en hauteur sur le « € » (`--jauge-mask-offset`), annoncé « Solde masqué » aux lecteurs d'écran.

## Exemple
```tsx
<LibappJauge value={56} amount="2 345,56 €" hidden={!show} onToggleHidden={() => setShow(!show)} />
```

## À éviter
Recomposer le texte autour d'un arc nu ; utiliser la jauge ailleurs qu'avant connexion sans validation DCX.

## Animations
* **Arrivée sur la page :** l'arc se remplit de 0 jusqu'à la valeur en `--jauge-enter-duration` (900 ms, `--jauge-easing`), pendant que le titre, le montant et la phrase apparaissent en fondu avec une légère montée.
* **Clic sur l'œil :** fondu croisé avec léger flou entre le montant et « **** € » en `--jauge-toggle-duration` (250 ms).
* Avec « Réduire les animations » activé sur l'appareil, tout s'affiche directement, sans mouvement.
