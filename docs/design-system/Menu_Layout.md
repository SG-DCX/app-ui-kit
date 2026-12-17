# Menu — composition native

La référence du 17 décembre 2026 est assemblée dans `/maquettes/menu` avec le kit LibApp.

- Header `logout-only`, titre Menu, déconnexion vers la Jauge.
- Tous les blocs de contenu gardent 16 px à gauche et à droite, soit 358 px de large dans le cadre de 390 px : profil, groupe de tuiles, Informations légales et Rubriques déplacées. Le groupe s’étire dans la largeur disponible ; les annotations `Missing layout="outline"` n’ajoutent aucun retrait. Le bandeau de fond, le header et la navigation restent pleine largeur.
- Bandeau de profil pleine largeur en `--color-bg-brand-light`. Carte blanche ombrée, avatar `user` blanc dans un cercle foncé, coordonnées et dernière connexion. Le profil reste **Manquant** : adaptation d'aperçu `MenuProfileCard` dans `Gaps.tsx`.
- `LibappGroupTile` pour Documents (`file-euro`), Connexion & Sécurité (`shield`), Paramètres (`settings`), Produits & Services (`euro-circle`). Connexion & Sécurité ouvre le changement de code secret.
- `LibappTile` pour Informations légales, sans pictogramme ni sous-titre.
- Encart « Rubriques déplacées », fermable et avec trois liens `LibappButtonLink`. Il reste **Manquant : MessageInfo avec titre et liens** : `MenuRelocatedInfo` utilise les tokens `--messageinfo-*` sans changer le contrat officiel de MessageInfo (pas de titre ni de liens).
- Les actions sans écran fourni affichent `LibappToaster`, sans inventer de destination.
- Le profil ouvre `/maquettes/profil`. Son séparateur reprend `--grouptile-divider-color` comme les tuiles groupées.
- Informations légales utilise `LibappTile type="Simple"` en 54 px. Les notifications utilisent le statut Info du catalogue par défaut.
- Version puis navigation fixe avec Menu actif ; conserver SG IA, le libellé officiel actuel, plutôt que l'ancien SoBot de la capture.

Les deux adaptations restent dans `Gaps.tsx`, hors barrel public et réservées aux maquettes. Le fond général conserve `--color-bg-default`, les surfaces blanches leur rayon et ombre de tuile. Les liens longs se replient sans troncature.