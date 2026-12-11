# Composant : Libapp_ChevronButton

## Rôle & Contexte d'usage
Bouton d'action de liste ou de navigation contextuelle associant un libellé en gras à un chevron directionnel (`Picto F/24/fleche_vide`), utilisé sur les écrans d'accueil pré-connexion (`Aides & urgences` sur l'écran `Jauge`) et les entrées de menus.

## Anatomie
1. **Conteneur interactif (`ChevronButtonContainer`) :** Zone cliquable horizontale (`min-height: 24px` à `40px`).
2. **`Label` (TEXT) :** Texte en `Text/SemiBold` (`Source Sans Pro SemiBold 16px`), couleur `--chevronbutton-text-default` (`#545454`).
3. **`Picto F/24/fleche_vide` (INSTANCE, `24px × 24px`) :** Chevron orienté à droite (ou bas selon `Type`), couleur `--chevronbutton-icon-default` (`#545454`).

## Propriétés & Variantes officielles
* **`type` :** Orientation / déclinaison d'affichage (`right` / `down` / `surface` `[À confirmer]`).
* **`label` (string) :** Libellé de l'action (ex. `"Aides & Urgences"`).
* **`disabled` (boolean) :** État désactivé.

## Dimensions & Tokens appliqués
* **Taille de l'icône `Picto F/24/fleche_vide` :** `24px × 24px`
* **Espacement texte-chevron :** `8px`
* **Typographie :** `Text/SemiBold` — `Source Sans Pro SemiBold 16px`
* **Couleurs :**
  * Texte : `var(--chevronbutton-text-default)` (`#545454`)
  * Icône chevron : `var(--chevronbutton-icon-default)` (`#545454`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Libapp_ChevronButton` pour ouvrir un panneau secondaire (`LibApp_Drawer`), une page d'aide ou déplier une section.
* **À éviter :**
  * Ne pas le confondre avec un lien textuel simple sans chevron (`Libapp_ButtonLink`).


## Débordement du libellé
Texte et icône restent sur une seule ligne, dans la largeur du parent. Le texte trop long est tronqué avec des points de suspension ; l'icône ne rétrécit pas et le lecteur d'écran conserve le libellé complet.
