# Header d’accueil rétractable et pictogrammes noirs

## Objectif

Sur **Proto de l’app → Accueil**, fluidifier le défilement : le header diminue lorsque l’utilisateur descend et ne conserve que la barre de statut et les rubriques **Comptes / Emprunter / Epargner / Assurer**. Les pictogrammes monochromes de la page d’accueil du portail deviennent également noirs.

## Changements prévus

### 1. Header rétractable sur l’accueil de l’app
- Garder le header `home-tabs` visible en haut pendant le défilement vertical.
- Replier progressivement la rangée **Contact / Notifications / Déconnexion** lors d’un scroll vers le bas : hauteur et opacité diminuent ensemble, sans saut brutal.
- Conserver la barre de statut iOS et les quatre rubriques, avec l’onglet actif toujours visible et cliquable.
- Redéployer les actions lors d’un scroll vers le haut, avec la même transition fluide.
- Préserver l’espacement initial de **16 px** entre le header et les notifications, sans superposition du contenu.
- Retirer les actions repliées de la navigation clavier et de la restitution accessible afin d’éviter des commandes invisibles mais focusables.
- Désactiver la transition lorsque l’utilisateur préfère réduire les animations.

### 2. États et documentation du kit
- Ajouter au catalogue **Composants → Header** un exemple `home-tabs` rétracté, en conservant l’exemple déployé.
- Documenter le comportement dans les fiches Header et Home Page ainsi que dans les guides du kit.
- Enregistrer cette règle de comportement dans la mémoire projet et suivre les deux sujets dans la roadmap.

### 3. Pictogrammes noirs sur la page d’accueil du portail
- Remplacer le rouge par le token noir pour les pictogrammes **Proto de l’app**, **Kit UI App**, les trois vignettes **Notice / Icônes / Composants** et les chevrons d’action.
- Conserver les libellés, pastilles, fonds et autres accents rouges existants.

## Détails techniques

- Ajouter à `LibappHeader` un état contrôlé `collapsed`, appliqué uniquement à `home-tabs` ; les autres variantes restent inchangées.
- Piloter cet état depuis `/maquettes/accueil` selon la direction du scroll vertical, avec un petit seuil pour éviter les changements intempestifs et les mises à jour limitées à une par frame.
- Utiliser un header `sticky` dans le flux normal, sans hauteur fixe dupliquée ni décalage artificiel des notifications.
- Écouter le scroll après hydratation, avec nettoyage des listeners ; ne rien lire côté serveur.
- Ajouter les éventuels tokens de hauteur ou d’animation dans `src/tokens.css` et leur équivalent W3C dans `src/tokens.w3c.json`.

## Vérifications

- Tests ciblés : état déployé/rétracté, barre de statut et rubriques conservées, actions invisibles non focusables, changement de rubrique toujours fonctionnel, pictogrammes utilisant le token noir.
- Playwright sur desktop et mobile : scroll réel vers le bas puis vers le haut, transition et hauteurs avant/après, absence de chevauchement, rubriques cliquables, couleur noire effective des pictogrammes.
- Vérifier les autres variantes du Header et le carrousel horizontal des notifications pour éviter toute régression.
- Exécuter les tests ciblés puis la suite complète et contrôler le build.
