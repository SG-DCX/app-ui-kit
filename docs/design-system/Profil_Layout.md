# Profil — composition native LibApp

- Accessible depuis la carte Camille Rosaline du Menu, route `/maquettes/profil`.
- `LibappHeader variant="back-only"`, titre Profil ; retour explicite vers le Menu, barre de statut iOS intégrée.
- `LibappGroupTile visualVariant="plain" showText={false}` : Coordonnées (`home`), Identité (`user`), Résidence fiscale (`home-euro`). Pictogrammes officiels noirs de 24 × 24 px sans fond, avec les dessins source de 24 px ; chevrons officiels de 16 px et séparateurs du kit.
- Fond `--color-bg-default`, marges de 16 px ; conserver rayon, ombre et typographie du GroupTile sans surcharges de page.
- Navigation basse LibappTabbar, Accueil sélectionné comme la capture, libellé SG IA conservé et indicateur iOS intégré.
- Les trois destinations détaillées ne sont pas fournies : retour via LibappToaster Info, sans formulaire inventé.