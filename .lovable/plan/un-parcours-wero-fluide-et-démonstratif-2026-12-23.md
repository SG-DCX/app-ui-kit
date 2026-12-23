# Un parcours Wero fluide et démonstratif

## Intention
Conserver les deux étapes, les textes et les composants actuels, mais montrer le chemin plutôt que juxtaposer deux pages. Les animations restent courtes, sobres et limitées à cette visite.

## Enchaînement proposé

### 1. Menu → Accueil → Wero
- Au clic sur « Retrouver Wero », donner un bref retour visuel sur le lien, puis sur l’onglet Accueil qui indique la destination.
- Faire une transition douce vers l’Accueil, sans écran blanc intermédiaire.
- Montrer le défilement jusqu’au widget Wero sur environ **600 ms**, sans voile pendant le déplacement : on voit où il se trouve dans la page.
- Une fois la cible stabilisée, faire apparaître le voile en **180 ms**, puis la bulle en **180 ms**, avec un léger déplacement vers sa position finale.
- Conserver la vraie découpe du kit et le widget lisible au-dessus de la navigation basse.

### 2. « Suivant » → Virements → Wero
- Au clic sur « Suivant », retirer progressivement la bulle et le voile en **150 ms**.
- Mettre brièvement en évidence l’onglet **Virements** pendant environ **200 ms**, avec un retour d’appui discret : c’est cet onglet qui explique le passage vers la seconde page, pas une fausse action sur le service Wero.
- Ouvrir Virements avec un fondu court, puis mettre en évidence sa tuile Wero.
- Faire revenir le voile et la bulle progressivement, avec le compteur 2/2 et « Fermer ».
- Viser un passage complet entre les deux étapes d’environ **600 à 800 ms**, sans attente artificielle.

### 3. Fermeture
- « Fermer », la croix, Échap ou un appui ailleurs déclenchent immédiatement la fermeture ; la disparition visuelle se termine en **150 ms**, sans changer de page.
- Ne jamais laisser un clic traverser le voile et déclencher une action involontaire.
- Éviter les doubles passages en cas d’appuis répétés, sans griser les boutons.

## Détails techniques
- Le fonctionnement actuel utilise un délai fixe de 1 seconde avant l’ouverture sur l’Accueil et une navigation directe sur « Suivant » ; remplacer cet enchaînement par des phases coordonnées : déplacement, mise en évidence, apparition, sortie et navigation.
- Ouvrir le spotlight lorsque le défilement est terminé et la cible stabilisée, plutôt qu’après un délai indépendant du déplacement.
- Garder la coordination entre pages dans le prototype, hors des exports publics du kit. Ne pas appliquer de transition globale aux autres parcours.
- Si le composant du kit évolue, exposer une animation optionnelle avec un choix nommé, conserver le comportement actuel par défaut et mettre sa documentation et son exemple à jour.
- Utiliser les tokens du kit pour les couleurs et les mises en évidence ; ne pas modifier les dimensions des bulles, les marges ou les zones tactiles de 24 × 24 px.
- Respecter « Réduire les animations » : déplacement instantané et aucun mouvement décoratif, avec les mêmes étapes et actions.
- Conserver le focus clavier, les annonces des étapes, les barres système et le header fixe avec la particularité de l’Accueil.
- Les tooltips restent signalés « Prochain » hors de l’écran mobile.

## Vérification
- Tester les phases, les appuis répétés, l’annulation et la préférence de réduction des animations.
- Vérifier le parcours depuis le Menu sur ordinateur et à 390 et 320 px : déplacement visible avant le voile, apparition sans saut, indication de l’onglet Virements, seconde étape et fermeture.
- Contrôler l’absence de flash blanc, de superposition de deux bulles, de cible masquée ou de modification des autres navigations.

## Hors périmètre
Aucun écran supplémentaire, aucune action bancaire réelle, aucun changement de contenu ou de présentation des liens du Menu.
