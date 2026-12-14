# Jauge d'avant connexion : alignement sur la capture

La jauge ne sert aujourd'hui que sur le premier écran avant connexion. Le composant devient donc la jauge « Bienvenue » complète, et non plus un simple arc dans lequel chaque écran recompose son texte.

## Ce qui change visuellement
1. **Arc** : environ 340 px de large, ouvert vers le bas. Les deux extrémités descendent un peu sous le centre, comme sur la capture. Le trait fait 16 px avec des bouts arrondis.
2. **Couleurs** : progression en vert succès, piste en gris très clair (plus pâle qu'aujourd'hui).
3. **Contenu intégré, centré dans l'arc** :
   - « Bienvenue » en Montserrat Bold 24 px ;
   - montant en Montserrat Bold 32 px, suivi de l'œil barré gris (24 px) pour masquer ou afficher le solde ;
   - phrase « Soit 56% du seuil max. configuré » en Source Sans Pro Regular 14 px gris, avec le pourcentage calculé à partir de la valeur.
4. **Solde masqué** : le montant est remplacé par « **** € », et l'œil change d'état. Le lecteur d'écran annonce « Afficher le solde » ou « Masquer le solde ».
5. **Maquette jauge** : elle utilise directement le nouveau composant, avec le montant 2 345,56 € de la capture.
6. **Catalogue** : trois exemples à 0 %, 56 % et 100 %, plus un exemple avec le solde masqué.

## Détails techniques
- `LibappGauge` : props typées `value`, `amount`, `title` (« Bienvenue » par défaut), `caption` (facultative, calculée sinon), `hidden` / `onToggleHidden`, `className`. L'arc est en SVG, avec `role="meter"` conservé. Le slot `children` est retiré.
- Nouveaux tokens `--gauge-*` (taille, épaisseur, couleurs de la piste et de la progression, typographies) dans `tokens.css` et `tokens.w3c.json`. La piste devient un gris plus clair.
- Mise à jour de `src/routes/maquettes/jauge.tsx`, `src/routes/composants.tsx`, de la fiche `Libapp_Gauge.md` et du test `gauge-drawer.test.tsx` : pourcentage annoncé, bascule masquer/afficher et texte calculé.
- Mémoire : la jauge n'est utilisée qu'avant connexion.
