# Composant : Libapp_ReviveHome

## Rôle & Contexte d'usage
Carte éditoriale, de relance contextuelle ou de notification affichée sur la Home Page (`HP`), disponible en variante compacte sans image ou avec un visuel vertical à gauche. Elle comporte un tag catégorie optionnel (`Libapp_Tag`), un titre en gras, un descriptif sur 2 lignes et une date optionnelle (`Show Date`). En haut de l'accueil, les notifications utilisent exclusivement la variante compacte sans image et forment un carrousel balayable horizontalement et fermable individuellement.

## Anatomie
1. **`Visual` (FRAME — optionnel) :** Image verticale à gauche (`88px` de large), rognée sur sa hauteur avec un bord droit arrondi ; le contenu textuel est positionné à droite. Sans visuel, la variante compacte affiche un pictogramme à gauche du texte, sans bandeau ni image.
2. **`Descriptif` (TEXT) :** Titre de la carte en `Heading/H3` (`Montserrat Bold 14px`), `#000000`.
3. **`Texte` (TEXT) :** Sous-titre sur 2 lignes max, `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
4. **`Date` (TEXT — conditionnel via `Show Date`) :** Mention temporelle en `Caption/Regular 14px`, `#747374` (`Color/text/tertiary`).
5. **Fermeture (`Libapp_ButtonIcon` — conditionnel) :** Bouton croix dans sa propre bande en haut de la carte (variante compacte) lorsqu'un callback `onDismiss` est fourni ; son nom accessible précise la notification à fermer.

## Propriétés & Variantes officielles
* **`Show Date` (boolean, défaut `true`) :** Affiche ou masque la date en pied de carte.
* **`title` & `description` (string) :** Titre (`Heading/H3 14px`) et descriptif (`Caption/Regular 14px`).
* **`visual` (ReactNode, optionnel) :** Image affichée à gauche dans la variante éditoriale ; utiliser un `<img>` en `object-cover`, avec une alternative textuelle lorsque l'image apporte de l'information. Ne pas renseigner cette propriété pour les notifications de l'accueil.
* **`date` (string, optionnel) :** Date affichée en bas de carte.
* **`onDismiss` (callback, optionnel) :** Affiche la croix et ferme la notification courante.
* **`dismissLabel` (string, défaut `"Fermer la notification"`) :** Nom accessible du bouton de fermeture ; inclure le titre lorsque plusieurs cartes sont présentes.

## Dimensions & Tokens appliqués
* **Ombre :** `--shadow-elevated` (DCX `Elevated/Default`, `0 2px 4px rgba(0,0,0,0.12)`), comme toutes les tuiles et bannières Revive
* **Largeur de référence :** `300px` pour les notifications de la HP, afin de laisser apparaître un extrait de la tuile suivante ; `304px` minimum ailleurs, extensible à toute la largeur utile du carrousel
* **Variante compacte sans image (notification) :** trois bandes empilées, hauteur adaptée au contenu (pas de hauteur minimale) :
  1. bande de fermeture : la croix seule, alignée à droite, sur toute la largeur ;
  2. bande de contenu : pictogramme `32px` centré verticalement à gauche, puis libellé secondaire (`description`, ex. « Compte xxx ») et titre en gras limité à 2 lignes ;
  3. bande de date : date alignée à droite.
* **Visuel latéral (variante éditoriale uniquement) :** `88px` de large, hauteur minimale de la carte `164px`, rognage `object-cover`
* **Typographie :**
  * Titre : `Heading/H3` — `Montserrat Bold 14px`, `#000000`
  * Description : `Caption/Regular` — `Source Sans Pro Regular 14px`, `#545454`
  * Date : `Caption/Regular` — `Source Sans Pro Regular 14px`, `#747374`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le titre à 2 lignes maximum (`line-clamp-2`) pour maintenir une hauteur homogène entre les cartes d'un carrousel.
  * Pour les notifications de l'accueil, utiliser la variante compacte sans image, un défilement horizontal avec `scroll-snap`, ne pas afficher de pastilles de pagination et permettre la fermeture de chaque tuile.
  * Ne jamais couper l'ombre : réserver un espace autour des tuiles à l'intérieur de la zone défilante (16px horizontalement, 8px verticalement), compensé par des marges externes négatives pour conserver l'alignement et la distance de 16px sous le header. Ne pas arrondir la zone de défilement elle-même.
  * Ne pas afficher de pastilles de pagination sur l’accueil ; retirer tout le carrousel lorsqu'il ne reste aucune notification.
* **À éviter :**
  * Ne pas surcharger le visuel avec plus d'un `Libapp_Tag`.
  * Ne pas empiler verticalement les notifications ReviveHome en haut de l'accueil.


## Versions

| Version | Statut | Description |
|---|---|---|
| `version="current"` (défaut) | Actuel | Croix en haut, pictogramme + titre, date en bas. Utilisée sur l'accueil. |
| `version="next"` | **Prochain** (bientôt développé) | Template alerting : date à gauche et croix à droite sur la première ligne ; carré de visuel 48 px sur fond #F1F1FA (`--revivehome-next-visual-bg`) avec pictogramme (`icon`) ; ligne d'info grise (`info`, ex. numéro de compte) au-dessus du titre Montserrat Bold 14/22, deux lignes max. Radius 8 px, ombre portée, sans contour, 316 × 136 px, padding gauche 16 px, droit 28 px, haut et bas 0, écart 16 px entre la ligne date et le contenu. |

Dans une maquette, toute utilisation de `version="next"` est encadrée par `<StatusFrame status="next" name="ReviveHome (prochaine)">`.
\nVersions supprimées : « Sans date » et « Avec tag » n'existent pas ; la date est toujours affichée.
