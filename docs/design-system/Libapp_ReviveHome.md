# Composant : Libapp_ReviveHome

## Rôle & Contexte d'usage
Carte éditoriale, de relance contextuelle ou de notification affichée sur la Home Page (`HP`), disponible en variante compacte sans image ou avec un visuel vertical à gauche. Elle comporte un tag catégorie optionnel (`Libapp_Tag`), un titre en gras, un descriptif sur 2 lignes et une date optionnelle (`Show Date`). En haut de l'accueil, les notifications utilisent exclusivement la variante compacte sans image et forment un carrousel balayable horizontalement et fermable individuellement.

## Anatomie
1. **`Visual` (FRAME — optionnel) :** Image verticale à gauche (`88px` de large), rognée sur sa hauteur avec un bord droit arrondi ; le contenu textuel est positionné à droite. Sans visuel, la variante compacte affiche un pictogramme à gauche du texte, sans bandeau ni image.
2. **`Descriptif` (TEXT) :** Titre de la carte en `Heading/H3` (`Montserrat Bold 14px`), `#000000`.
3. **`Texte` (TEXT) :** Sous-titre sur 2 lignes max, `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
4. **`Date` (TEXT — conditionnel via `Show Date`) :** Mention temporelle en `Caption/Regular 14px`, `#747374` (`Color/text/tertiary`).
5. **Fermeture (`Libapp_ButtonIcon` — conditionnel) :** Bouton croix en haut à droite de la carte lorsqu'un callback `onDismiss` est fourni ; son nom accessible précise la notification à fermer.

## Propriétés & Variantes officielles
* **`Show Date` (boolean, défaut `true`) :** Affiche ou masque la date en pied de carte.
* **`title` & `description` (string) :** Titre (`Heading/H3 14px`) et descriptif (`Caption/Regular 14px`).
* **`tagLabel` (string, optionnel) :** Libellé du tag placé au-dessus du titre dans la variante avec visuel latéral.
* **`visual` (ReactNode, optionnel) :** Image affichée à gauche dans la variante éditoriale ; utiliser un `<img>` en `object-cover`, avec une alternative textuelle lorsque l'image apporte de l'information. Ne pas renseigner cette propriété pour les notifications de l'accueil.
* **`date` (string, optionnel) :** Date affichée en bas de carte.
* **`onDismiss` (callback, optionnel) :** Affiche la croix et ferme la notification courante.
* **`dismissLabel` (string, défaut `"Fermer la notification"`) :** Nom accessible du bouton de fermeture ; inclure le titre lorsque plusieurs cartes sont présentes.

## Dimensions & Tokens appliqués
* **Largeur de référence :** `304px` minimum, extensible à toute la largeur utile du carrousel sur la HP
* **Variante compacte sans image :** hauteur minimale `156px`, pictogramme `32px` à gauche, date alignée à droite en pied de carte
* **Visuel latéral (variante éditoriale uniquement) :** `88px` de large, hauteur minimale de la carte `164px`, rognage `object-cover`
* **Typographie :**
  * Titre : `Heading/H3` — `Montserrat Bold 14px`, `#000000`
  * Description : `Caption/Regular` — `Source Sans Pro Regular 14px`, `#545454`
  * Date : `Caption/Regular` — `Source Sans Pro Regular 14px`, `#747374`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le texte descriptif à 2 lignes (`line-clamp-2`) pour maintenir une hauteur homogène entre les cartes d'un carrousel.
  * Pour les notifications de l'accueil, utiliser la variante compacte sans image, un défilement horizontal avec `scroll-snap`, synchroniser `Libapp_Carousseldot` et permettre la fermeture de chaque tuile.
  * Retirer la pagination lorsqu'il ne reste qu'une notification et retirer tout le carrousel lorsqu'il ne reste aucune notification.
* **À éviter :**
  * Ne pas surcharger le visuel avec plus d'un `Libapp_Tag`.
  * Ne pas empiler verticalement les notifications ReviveHome en haut de l'accueil.

