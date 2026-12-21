# Menu — composition native

La référence du 17 décembre 2026 est assemblée dans `/maquettes/menu` avec le kit LibApp.

- Header `logout-only`, titre Menu, déconnexion vers la Jauge.
- Tous les blocs de contenu gardent 16 px à gauche et à droite, soit 358 px de large dans le cadre de 390 px : profil, groupe de tuiles, Informations légales et Rubriques déplacées. Le groupe s’étire dans la largeur disponible ; les annotations `Missing layout="outline"` n’ajoutent aucun retrait. Le bandeau de fond, le header et la navigation restent pleine largeur.
- Bandeau de profil pleine largeur en `--color-bg-brand-light`. `LibappProfileCard` fournit la carte blanche ombrée, l’avatar `user` blanc dans un cercle gris foncé (`--color-icon-secondary`), les coordonnées et la dernière connexion. Composant réutilisable du kit, sans mention Manquant.
- Les textes du profil reprennent exactement ceux de GroupTile : nom en Montserrat Bold avec `--grouptile-font-size` et `--grouptile-title-text`, sous-titre en Source Sans Pro Regular avec `--grouptile-font-size` et `--grouptile-subtitle-text`, sans marge ajoutée entre les deux lignes.
- L’avatar conserve sa zone de 64 × 64 px et 16 px d’écart avec les textes. Le chevron de 16 px partage la ligne du nom avec un écart de 4 px ; le sous-titre dispose de toute la largeur dessous et reste sur une ligne à 390 px, sans troncature. Sur petit écran, le repli est autorisé.
- `LibappGroupTile` pour Documents (`file-euro`), Connexion & Sécurité (`shield`), Paramètres (`settings`), Produits & Services (`euro-circle`). Connexion & Sécurité affiche « écran non fourni » ; le changement de code secret reste accessible uniquement dans les pages masquées.
- `LibappTile` pour Informations légales, sans pictogramme ni sous-titre.
- « Rubriques déplacées » utilise le `LibappMessageInfo` existant, avec fermeture, sans mention Manquant. Le titre, le texte et les trois liens soulignés sont intégrés dans son fond bleu, alignés à droite de l’icône, comme dans la capture. Aucun nouveau statut n’est ajouté.
- Les actions sans écran fourni affichent `LibappToaster`, sans inventer de destination.
- Le profil ouvre `/maquettes/profil`. Son séparateur reprend `--grouptile-divider-color` comme les tuiles groupées.
- Informations légales utilise `LibappTile type="Simple"` en 54 px. Les notifications utilisent le statut Info du catalogue par défaut.
- Version puis navigation fixe avec Menu actif ; conserver SG IA, le libellé officiel actuel, plutôt que l'ancien SoBot de la capture.

La carte profil est exportée depuis `src/index.ts` et documentée dans `Libapp_ProfileCard.md`. `MenuRelocatedInfo` fournit le titre, le message et les liens au MessageInfo existant, hors barrel public et réservé aux maquettes. Le fond général conserve `--color-bg-default`, les surfaces blanches leur rayon et ombre de tuile. Les liens longs se replient sans troncature.