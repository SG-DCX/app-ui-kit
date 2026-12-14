# Notification « alerting » en deux versions et onglets de statut

## 1. Deux versions de la notification (ReviveHome)
- **Actuelle** : la version que vous avez sélectionnée ne change pas (croix en haut, pictogramme et titre, date en bas).
- **Prochaine** : nouvelle version d'après votre template.
  - En haut : la date à gauche (Regular, gris) et la croix à droite.
  - Au centre : un carré de visuel arrondi sur fond #F1F1FA avec le pictogramme. À côté, une ligne d'information en gris (« Compte N°0385 76543 7632 ») au-dessus d'un titre en gras (Montserrat Bold), limité à deux lignes.
  - Comme toutes les tuiles : radius 8 px, ombre portée, aucun contour.
- On passe de l'une à l'autre par un choix de version dans le même composant (`version="current"` ou `version="next"`). Ce n'est pas un nouveau composant. La version actuelle reste celle par défaut, donc l'accueil ne change pas.

## 2. Statut de chaque composant : Actuel, À vérifier, Prochain
- Chaque composant ou version reçoit un statut :
  - **Actuel** : présent et développé.
  - **À vérifier** : Input, OptionCard, AmountTile et ProgressBar.
  - **Prochain** : bientôt développé. Pour l'instant, la nouvelle notification.
- **Catalogue `/composants`** : des onglets « Tous · Actuels · À vérifier · Prochains » en haut de la barre latérale filtrent la liste et les sections. Chaque section et chaque exemple porte son tag de statut : orange pour À vérifier, bleu pour Prochain.
- **Maquettes** : un usage marqué Prochain est entouré d'un cadre « Prochain : <nom> », sur le même principe que « À vérifier ».

## 3. Documentation
- La fiche ReviveHome décrit les deux versions et leur statut.
- Les guides expliquent les trois statuts et la façon de les utiliser dans une maquette.
- Mise à jour des règles du kit et de la mémoire.

## Détails techniques
- `src/lib/unverified-components.ts` devient `src/lib/component-status.ts` : `COMPONENT_STATUS` (current, to-verify, next) avec des entrées par composant et par version (`ReviveHome:next`). `isUnverified` est conservé.
- `LibappReviveHome.tsx` : prop `version?: 'current' | 'next'` et prop `info?: string` pour la ligne grise. Tokens `--revivehome-next-*` pour le visuel et les espacements.
- `Gaps.tsx` : `ToVerify` est généralisé en `StatusFrame` (`status`), et un tag bleu est ajouté pour « Prochain ».
- `composants.tsx` : filtre par statut, combiné à la recherche, et cas « Version prochaine » dans la section ReviveHome.
- Tests : la liste des statuts et le rendu de la version prochaine (date en haut, ligne d'information, titre).
- Contrôle à l'écran du catalogue filtré et de la nouvelle notification.
