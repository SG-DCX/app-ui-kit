# Composant : Tooltips (App tour)

## Rôle & Contexte d'usage
Bulle d'aide contextuelle ou d'étape de visite guidée (*App tour*) pointant vers un élément précis de l'interface grâce à une flèche directionnelle (`Arrow`), affichant un compteur d'étapes (`Libapp_Tag` ex. `"1/2"`), un titre, un texte explicatif et un bouton d'action (`Libapp_Button` ex. `"Suivant"`).

## Anatomie
Selon la planche officielle *Anatomy* :
1. **`Arrow` (FRAME) :** Pointe triangulaire orientée vers l'élément cible (haut, bas, gauche ou droite selon `Position`).
2. **`Libapp_Tag` (INSTANCE, `36px × 20px`) :** Badge de progression d'étape (ex. `"1/2"`).
3. **`Libapp_Icon` (INSTANCE, `24px × 24px` — `Cross`) :** Bouton de fermeture `X` en haut à droite.
4. **`Title` (TEXT) :** Titre sur 1 à 2 lignes max (`"Le titre peut passer sur deux lignes"`), `Heading/H4` (`Montserrat SemiBold 14px`), `#000000`.
5. **`Label` (TEXT) :** Texte d'accompagnement sur 2 lignes max (`"Un texte d'accompagnement qui peut passer sur deux lignes"`), `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
6. **`Libapp_Button` (INSTANCE, `120px × 36px`) :** Bouton `Primary` rouge (`"Suivant"`, `Text/SemiBold 16px`).

## Propriétés & Variantes officielles
* **`Position` :** Orientation de la flèche `Arrow` (`Top` | `Bottom` | `Left` | `Right`).
* **`stepTag` (string, ex. `"1/2"`) :** Compteur affiché dans `Libapp_Tag`.
* **`title` (string) :** Titre en `Montserrat SemiBold 14px`.
* **`description` (string) :** Texte explicatif en `Source Sans Pro Regular 14px`.
* **`ctaLabel` (string, défaut `"Suivant"`) :** Libellé du bouton `120px × 36px`.
* **`onNext` & `onClose` :** Callbacks de navigation et de fermeture.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `265px × 180px`
* **Sous-instances :**
  * `Libapp_Icon` (`Cross`) : `24px × 24px`
  * `Libapp_Tag` : `36px × 20px`
  * `Libapp_Button` : `120px × 36px`
* **Typographie :**
  * Titre : `Heading/H4` — `Montserrat SemiBold 14px`, `var(--tooltip-title-text)` (`#000000`)
  * Description : `Caption/Regular` — `Source Sans Pro Regular 14px`, `var(--tooltip-body-text)` (`#545454`)
  * Bouton : `Text/SemiBold 16px`
* **Couleurs :**
  * Fond bulle & flèche : `var(--tooltip-bg-default)` (`var(--color-bg-status-neutral)` / `#FBFBFB`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le titre et le texte d'accompagnement à **2 lignes maximum** chacun pour respecter la hauteur de `180px`.
  * Toujours permettre de quitter le tour guidé via la croix `Cross` (`24px × 24px`) en haut à droite.
* **À éviter :**
  * Ne pas afficher plusieurs tooltips simultanément sur le même écran.

