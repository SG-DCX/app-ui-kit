# Remplacer les chevrons des tuiles par le SVG fourni

## Résultat attendu
Toutes les tuiles utilisent votre fichier `Chevron_right.svg`, avec son tracé exact, ses proportions et sa taille de **16 × 16 px**. La bibliothèque d’icônes présente ce même dessin comme référence pour les tuiles.

## Changements prévus
1. **Conserver l’original** dans les assets du kit, sans modifier ses octets. Le dessin fourni possède un tracé plein et une couleur grise ; ne pas le reconstruire ni modifier sa graisse.
2. **Remplacer le chevron des composants** Tile, GroupTile et Widget, ainsi que celui de la carte profil du Menu. Couvrir les comptes, crédits, cartes à débit immédiat et services, Wero inclus. Conserver les actions, les marges et les dimensions des tuiles.
3. **Mettre à jour la bibliothèque d’icônes** : le chevron droit de 16 px utilise le fichier fourni plutôt que le dessin précédent, y compris pour les appels existants en version compacte. Identifier cette référence dans la galerie ; ne pas fabriquer de nouvelles tailles ni toucher aux autres directions de flèches.
4. **Actualiser la documentation** des tuiles et des icônes pour désigner ce fichier comme référence.

## Vérifications
- Comparer le tracé affiché à celui du SVG fourni.
- Vérifier l’accueil, Wero, le Menu, le Profil et les exemples concernés du catalogue sur mobile et ordinateur.
- Confirmer le même dessin dans la galerie d’icônes à 16 px, sans doublon de référence.
- Vérifier les interactions des tuiles et conserver les marges de 16 px du Menu.

## Détails techniques
- Le fichier fourni définit `width="16"`, `height="16"` et `viewBox="0 0 16 16"`.
- Les tuiles utilisent actuellement `AppIcon name="chevron-right" variant="compact" size={16}`. Le rendu privilégie aujourd’hui les dessins de la planche ; une simple copie du SVG ne suffit donc pas à les remplacer.
- Donner au SVG fourni la priorité ciblée pour le chevron droit de 16 px, sans altérer les fichiers historiques de la planche ni les autres tailles.
- Dans la version utilisée par les composants, seul le remplissage devient `currentColor` pour utiliser le token gris correspondant au fichier fourni ; le tracé reste strictement identique. L’original conserve sa couleur et reste intact.
