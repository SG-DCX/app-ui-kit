# Notice et Icônes en pages web

## Objectif
Présenter **Notice** et **Icônes App** comme de vraies pages de documentation sur grand écran, dans la continuité du sommaire **Kit UI App**, sans cadre de téléphone.

## Changements prévus
- **Présentation commune** : en-tête APP UI KIT, retour « Kit UI App », titre bien visible et contenu centré sur une largeur généreuse, cohérente avec le sommaire existant.
- **Notice** : retirer la limite de 390 px et l’ombre de cadre mobile. Organiser les contenus existants en sections lisibles (« Ce que contient le kit », « Demander une évolution », « Démarrer un projet »), avec une mise en page aérée sur ordinateur et empilée sur petit écran. Conserver les textes et consignes.
- **Icônes** : retirer le cadre mobile et utiliser une galerie large à plusieurs colonnes, qui s’adapte à l’espace disponible. Garder les noms complets, les cinq tailles, les indications de marge et de trait, et « Afficher la zone utile ». Rassembler ces contrôles au-dessus de la galerie.
- Conserver les couleurs et polices SG, les liens existants et les adresses `/notice` et `/icones`.
- **Sommaire Kit UI App** : passer les pictogrammes des trois cartes en noir via `--color-icon-primary`, sans changer leur fond. Le rouge reste réservé aux accents et aux actions, pas à ces pictogrammes.

## Périmètre
Aucun changement des dessins d’icônes, des composants du kit, du catalogue Composants ou des écrans du prototype. Sur téléphone, ces deux pages restent lisibles, sans simulation d’un écran d’application.

## Détails techniques
- Modifier uniquement la présentation des deux routes ; retirer `MobileFrame` de la galerie.
- Dans `/kit-ui-app`, remplacer le token rouge des pictogrammes des cartes par le token noir existant.
- Utiliser les tokens existants et conserver les métadonnées propres à chaque page.
- Documenter l’exception : les pages de ressources sont des pages web ; le cadre de 390 px reste réservé aux aperçus mobiles.

## Vérifications
- Vérifier les deux pages sur grand écran et téléphone : absence de cadre mobile, lecture confortable, aucun débordement horizontal.
- Tester les cinq tailles et l’affichage de la zone utile dans la galerie.
- Vérifier que les trois pictogrammes du sommaire Kit UI App sont noirs sur leur fond actuel.
- Vérifier les allers-retours depuis Kit UI App, la navigation clavier et les tests de navigation existants.
