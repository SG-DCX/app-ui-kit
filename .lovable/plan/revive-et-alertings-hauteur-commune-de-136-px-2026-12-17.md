# Revive et alertings — hauteur commune de 136 px

## Constat vérifié
Sur l’accueil, les cinq cartes mesurent actuellement 136 px. Le cadre « Prochain » entourant les alertings ajoute toutefois du retrait et une bordure : il mesure 148 px et réduit aussi la largeur intérieure. Le composant alerting et les Revive hors accueil autorisent par ailleurs une hauteur minimale extensible plutôt qu’une hauteur fixe.

## Corrections prévues
- Fixer la hauteur des **bannières publicitaires Revive et des alertings à 136 px** dans leurs composants partagés, quelle que soit leur utilisation.
- Dans le carrousel d’accueil, conserver les cartes à 316 × 136 px et retirer le retrait du cadre de statut autour des alertings : la mention **Prochain** reste visible, sans modifier leurs dimensions ni leur alignement avec les Revive.
- Préserver les ombres, les gouttières du carrousel, les 16 px sous le header, le balayage et la fermeture individuelle.
- Vérifier que les contenus prévus tiennent dans les 136 px sans couper le texte ni les actions ; ne pas compenser par une hauteur plus grande.
- Ne pas modifier la bannière distincte **« Les offres du moment »**, qui conserve sa règle dédiée de 76 px.

## Kit et vérifications
- Remplacer les mentions de hauteur extensible dans les fiches et instructions concernées par la règle des 136 px fixes.
- Garder le mode de cadre sans retrait réservé aux usages qui le demandent, sans changer les autres annotations des maquettes.
- Rejouer les tests existants du carrousel et des Revive.
- Vérifier les cartes et leurs cadres à 136 px sur mobile et ordinateur, dans l’accueil et le catalogue ; vérifier aussi les usages Connexion et Carte bancaire et la fermeture des deux types de tuiles.
