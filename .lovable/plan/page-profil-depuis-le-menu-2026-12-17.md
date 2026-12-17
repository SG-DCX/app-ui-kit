# Page Profil depuis le Menu

## Résultat attendu
Au clic sur « Camille Rosaline » dans le Menu, ouvrir une page **Profil** reprenant la capture : en-tête rouge avec retour, carte blanche à trois entrées, grand espace libre et navigation basse.

## Réalisation
- Ajouter la page Profil aux maquettes de l’app native et relier la carte profil du Menu à cette page, à la place du message « écran non fourni » actuel.
- Réutiliser **LibappHeader** avec sa barre de statut iOS. Ajouter une variante dédiée au retour seul, sans recherche ni déconnexion ; le retour ouvre le Menu.
- Réutiliser **LibappGroupTile** pour les entrées **Coordonnées**, **Identité**, **Résidence fiscale**, sans sous-titres, avec filets et chevrons à droite.
- Utiliser les pictogrammes officiels noirs **home**, **user**, **home-euro**. Compléter le GroupTile avec une option de présentation du visuel sans fond, pour correspondre à cette capture ; conserver par défaut le carré bleu clair des autres usages.
- Conserver le fond de page du kit, les marges de 16 px, l’ombre et les coins de 8 px de la carte, dans le cadre mobile de 390 px centré sur ordinateur.
- Réutiliser **LibappTabbar** et son indicateur iOS. Reprendre « Accueil » sélectionné comme dans la capture, sans modifier le libellé actuel « SG IA » dans le kit.
- Pour les trois rubriques dont les écrans détaillés ne sont pas fournis, afficher un retour explicite via **LibappToaster**, sans inventer de formulaires.

## Détails techniques et documentation
- Nouvelle route `/maquettes/profil` avec ses propres métadonnées ; mise à jour de l’inventaire des maquettes et du clic dans `/maquettes/menu`.
- Documenter les variantes ajoutées au Header et au GroupTile, et les montrer dans le catalogue. Maintenir leurs exports et leurs exemples d’utilisation pour les projets consommateurs.
- Documenter la composition de la page Profil et ses liens.

## Vérification
- Tester le parcours **Menu → Profil → retour Menu**, les trois actions et la navigation basse.
- Contrôler l’affichage sur mobile et ordinateur : pictogrammes noirs, aucun débordement, carte sous l’en-tête, navigation basse dégagée et focus clavier visible.
- Vérifier que les variantes existantes du Header et du GroupTile ne changent pas d’apparence.
