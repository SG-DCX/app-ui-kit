# Écran de connexion — saisie de l’identifiant

## Résultat attendu
Reprendre `/maquettes/connexion` selon la nouvelle capture et afficher **« Ecran à venir - pas encore dev »** au-dessus du téléphone, hors de son contenu, sur ordinateur comme sur mobile.

## Mise en page
- Remplacer le premier affichage actuel de saisie du code secret par l’étape **« Quel est votre identifiant ? »**.
- Composer le haut avec la barre de statut du kit et l’emplacement centré du logo SG, sans bandeau rouge ni titre « Connexion ».
- Respecter les marges latérales de 16 px et les espacements de la capture entre le logo, le titre, le champ, la ligne « Se souvenir de moi » et les actions.
- Utiliser `LibappInput` pour l’identifiant, avec un libellé accessible relié au titre, sans répéter visuellement ce titre au-dessus du champ.
- Composer la ligne « Se souvenir de moi » entre deux séparateurs avec l’interrupteur système partagé et `LibappFieldInfo` pour son aide.
- Utiliser `LibappButton` pour **« Valider »**, toujours actif, et `LibappButtonLink` pour **« Identifiant oublié »**.
- Afficher en bas le clavier numérique de prévisualisation : trois colonnes, chiffres dans l’ordre de la capture, lettres associées, zéro centré et effacement. Conserver l’indicateur iOS du kit. Ce clavier reste une adaptation web de démonstration, pas un nouveau composant officiel.
- Préserver le fond de page du kit et ses polices ; ne pas copier le gris de fond de maquette ni ajouter de couleurs hors tokens.

## Comportement
- Le clavier et le clavier physique alimentent le même champ ; l’effacement retire le dernier chiffre.
- « Valider » avec un champ vide affiche une erreur accessible ; un identifiant numérique renseigné ouvre l’étape de code secret existante.
- Conserver le code de démonstration `123456` et l’arrivée sur l’accueil après validation, sans créer de connexion réelle ni enregistrer l’identifiant.
- « Identifiant oublié » affiche un retour de démonstration explicite, sans inventer un parcours de récupération.
- Conserver les statuts du kit pour Input et Code secret ; la mention extérieure concerne l’écran entier, sans changer le statut de tous ses composants.

## Logo officiel
La capture montre **SG — PARLONS ARGENT**. Le projet dispose actuellement du dessin **SG — L’avenir c’est vous**, pas du SVG correspondant à cette nouvelle signature. Prévoir son emplacement et son intégration, mais **ne pas redessiner ni recomposer le logo à partir de la capture**. Le remplacement exact attend le fichier officiel ; les autres ajustements ne dépendent pas de sa réception.

## Détails techniques
- Limiter les modifications à la connexion, aux adaptations nécessaires des éléments partagés et aux fichiers de documentation/tests concernés.
- Si nécessaire, étendre `LibappInput` avec des attributs de saisie typés et une option de présentation du libellé, en conservant son association accessible et ses usages actuels.
- Garder le clavier de démonstration et la mention d’écran dans les surfaces de prévisualisation, hors des exports du kit ; utiliser les tokens existants ou ajouter les tokens réellement nécessaires avec leurs équivalents W3C.
- Documenter l’écran à venir et toute évolution d’API ; actualiser le catalogue et les informations consommateur si un composant partagé évolue.

## Vérifications
- Vérifier visuellement la capture à 390 px, l’absence de débordement à 320 px et la mention extérieure sur ordinateur.
- Tester saisie, effacement, aide, interrupteur, validation vide, passage au code secret puis arrivée sur l’accueil avec `123456`.
- Exécuter les tests concernés et vérifier l’absence d’erreurs de rendu.
