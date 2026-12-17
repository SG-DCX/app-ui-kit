# Page Menu reprise d'après la capture

Refaire `/maquettes/menu` pour qu'elle corresponde à l'attendu, avec les composants du kit. Ce qui n'existe pas dans le kit reste signalé « Manquant », sans inventer de nouveau composant officiel.

## Ce qui change à l'écran (de haut en bas)

1. **Header rouge « Menu »** avec bouton de déconnexion : inchangé (déjà conforme).
2. **Bandeau profil** : une bande bleu clair (#F1F1FA, la teinte des accès rapides) de bord à bord sous le header, contenant la carte blanche ombrée :
   - grand rond gris foncé (64 px) avec le pictogramme officiel `user` en blanc ;
   - « Camille Rosaline » en gras, « Coordonnées • Identité • Résidence » dessous, chevron gris à droite ;
   - filet, puis « **Dernière connexion :** 12/10/2026 à 16h56 » (libellé en gras, date en regular, sans soulignement).
   La carte reste encadrée « Manquant : Carte profil », aucun composant du kit ne la couvre.
3. **Liste Documents / Connexion & Sécurité / Paramètres / Produits & Services** : toujours `LibappGroupTile`, sur le fond de page #FBFBFB. Documents passe au pictogramme officiel `file-euro` (document avec €), comme sur la capture. Connexion & Sécurité continue d'ouvrir le changement de code secret.
4. **Informations légales** : passe d'un lien texte centré à une tuile blanche ombrée pleine largeur (titre en gras + chevron), via `LibappTile` sans sous-titre ni pictogramme.
5. **Encart « Rubriques déplacées »** : encart bleu clair à contour bleu avec icône info, croix de fermeture, titre gras, texte gris et trois liens soulignés (« Retrouver Wero », « Retrouver Prélèvements », « Contestation, réclamation, résiliation »). Le MessageInfo du kit n'a ni titre ni liens : l'encart est composé avec ses couleurs et `LibappButtonLink` pour les liens, et encadré « Manquant : MessageInfo avec titre et liens ». La croix le masque réellement.
6. **Numéro de version** conservé sous l'encart, au-dessus de la barre de navigation.
7. **Barre de navigation** : inchangée, onglet Menu actif. Le libellé de l'assistant reste « SG IA » (libellé officiel fourni plus tôt), alors que la capture montre l'ancien « SoBot ».

Les liens de l'encart et « Informations légales » affichent le message « écran non fourni » existant, comme sur la page Virements.

## Vérifications
- Capture Playwright à 390 px et 1175 px comparée à la référence : bandeau bleu clair, ordre des blocs, aucun débordement, aucune erreur.
- Clavier : chaque tuile, lien et la croix sont atteignables avec focus visible ; la croix masque l'encart.
- Tests existants verts ; mise à jour de la fiche `Virements_Layout.md`-type pour le Menu (`docs/design-system/Menu_Layout.md`) et de `roadmap.md`.

## Détails techniques
- Fichier principal : `src/routes/maquettes/menu.tsx`. Aucun composant du barrel modifié.
- Bandeau : `bg-[var(--color-bg-brand-light)]` en pleine largeur, carte en `--tile-radius` / `--tile-shadow` sans contour ; avatar `--color-icon-primary` en fond et `--color-text-inverse` pour le pictogramme.
- Encart : tokens `--messageinfo-*` existants, liens `LibappButtonLink`, état local `dismissed`.
- Toaster : `LibappToaster` comme dans `virements.tsx`.
