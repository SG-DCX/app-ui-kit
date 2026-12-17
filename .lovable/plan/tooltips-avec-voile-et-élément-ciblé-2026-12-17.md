# Tooltips avec voile et élément ciblé

## Résultat attendu
- Ajouter à la visite guidée un voile **#010035 à 60 %**, en réutilisant le token existant du kit.
- Laisser l’élément ciblé parfaitement visible grâce à une **vraie découpe dans le voile**, avec un contour et des coins arrondis autour de lui.
- Garder cet élément ciblé cliquable, tandis que le reste de l’écran est bloqué.
- Afficher la **barre de statut et l’indicateur d’accueil en blanc au-dessus du voile**, avec les composants système existants du kit.
- Conserver la bulle actuelle, sa flèche, son compteur, « Suivant » et sa croix de fermeture.

## Catalogue et accessibilité
- Ajouter dans `/composants` un exemple interactif sur fond mobile : ouverture du tour, élément ciblé visible et actionnable, passage à l’étape suivante et fermeture.
- Positionner la bulle par rapport à la cible sans la couper dans le cadre mobile.
- Donner à la bulle un nom accessible, permettre la fermeture par Échap, gérer le focus entre les actions du tour et la cible, puis restituer le focus à la fermeture.
- Vérifier au clavier et à la souris que seule la cible traverse la découpe ; les autres zones restent inactives.

## Mise en œuvre technique
- Créer un `TooltipsSpotlight` réutilisable qui compose `Tooltips`, mesure sa cible et suit les changements de taille ou de position.
- Dessiner le voile et sa découpe arrondie en SVG afin que le trou soit visuel et laisse réellement passer les interactions vers la cible.
- Réutiliser `LibappStatusBar` et `LibappHomeIndicator` en variante claire, sans changer leur nature illustrative.
- Ajouter les tokens de voile, contour et géométrie dans `src/tokens.css` avec leurs équivalents W3C, exporter le nouveau composant dans `src/index.ts` et renseigner ses exemples d’usage.
- Mettre à jour la fiche Tooltips, les guides du kit et les mémoires concernées.

## Vérifications
- Tests ciblés : couleur du voile, barres système claires, découpe présente, actions Suivant/Fermer et clic sur la cible.
- Vérification Playwright dans le catalogue aux largeurs desktop et mobile, avec captures et contrôle des erreurs navigateur.
- Contrôle du build et conservation des exemples actuels des quatre directions de flèche.
