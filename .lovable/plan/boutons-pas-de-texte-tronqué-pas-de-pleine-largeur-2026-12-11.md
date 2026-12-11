# Boutons : pas de texte tronqué, pas de pleine largeur

## Ce qui change
- **Plus de « … »** : le texte d'un bouton n'est jamais coupé par des points de suspension.
- **Plus de bouton pleine largeur** : l'option « fill » (bord à bord) disparaît du bouton primaire et du secondaire. Il ne reste que la largeur standard (taille fixe) ou ajustée au texte, toujours sous la largeur maximum.
- **Tailles** : grande **248 × 48** maximum (au lieu de 240), petite **120 × 36**, pour le primaire et le secondaire.
- **Texte trop long** : il reste sur une ligne ; la règle de rédaction devient « libellé court, qui tient dans le bouton ». Le catalogue montre un exemple de libellé conforme et la fiche le précise.

## Où
- Composant bouton, ses réglages de taille et leur source officielle.
- Catalogue (section Button) : retrait des cas « fill » et « texte tronqué ».
- Maquettes utilisant un bouton pleine largeur : passage en largeur standard.
- Fiche bouton, guides sur Git, règles du projet et mémoire « boutons » (la règle « tronqué » et « fill/hug » est remplacée).
- Tests : 248 × 48, 120 × 36, absence de troncature et d'option pleine largeur.

## Détails techniques
- `--button-lg-max-width: 248px` (CSS + W3C).
- `ButtonWidth = 'standard' | 'hug'` ; retrait de `truncate`, garder `whitespace-nowrap`.
- Même retrait de `truncate` sur `LibappButtonLink`.
- Vérification Playwright des dimensions sur `/composants#button`.
