# Header « accueil avec rubriques » : alignement sur la référence

## Ce qui change
1. **Pictogramme contact** : le premier pictogramme en haut à droite devient le pictogramme officiel **téléphone + enveloppe**, à la place de l'actuel (mains). La cloche et la déconnexion restent telles quelles.
   - Ce pictogramme n'existe pas encore dans la librairie d'icônes. Je le redessine à partir de votre capture, dans le même style que les autres (trait filaire, 24 px, marge 1,5 px), et je l'ajoute aux 5 tailles officielles. Si vous avez le fichier SVG officiel, envoyez-le et je le remplacerai à l'identique.
2. **Rubriques Comptes / Emprunter / Épargner / Assurer** : le header utilise le composant Onglets en version blanche, avec le même comportement que le reste du kit :
   - 16 px de marge à gauche et à droite, donc le trait ne touche pas le bord du rouge ;
   - un espace de 16 px entre les rubriques, réparties automatiquement ;
   - libellés en 16 px (SemiBold pour la rubrique active), trait blanc sous la rubrique active ;
   - 16 px de rouge sous le trait.
3. **Marges générales** : toutes les variantes du header gardent 16 px à gauche et à droite (pictogrammes d'action, flèche retour, déconnexion). Je contrôle les quatre variantes de votre capture et je corrige celles qui ne sont pas à 16 px.

## Où le voir
- Catalogue, section Header, et maquette de l'accueil.
- Fiche du header et fiche des icônes mises à jour.

## Détails techniques
- `LibappHeader` (`home-tabs`) : remplace `HeartHandshake` par `AppIcon name="phone-mail"`, remplace la `nav` maison par `<LibappTabs color="white">` + `pb-4`, conteneurs d'actions en `px-4`.
- Nouveau source `src/components/icons/source/phone-mail.svg`, régénération par `scripts/generate-app-icons.py` (71 icônes par taille ; tests de comptage mis à jour).
- Mesure Playwright des marges (16 px gauche/droite, 16 px sous le trait) sur les quatre variantes.
