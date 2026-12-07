# Composant : Libapp_CB Detail

## Rôle & Contexte d'usage
Bloc visuel principal de l'écran `Cartes` affichant le visuel réaliste de la carte bancaire du client (`CB_base` : logo Société Générale, visuel carte, réseau `CB` / `VISA`, 4 derniers chiffres masqués `**** **** **** 6773`, nom du titulaire) accompagné de deux boutons d'action rapides en dessous (`Changer ma carte`, `Ajouter une option`).

## Anatomie
1. **`CB_base` / `CB` (INSTANCE, `286px × 176px`) :** Visuel de la carte bancaire aux coins arrondis (`12px`), affichant :
   * Logo Société Générale et réseau `CB` en haut.
   * Numéro masqué (`**** **** **** 6773`, `Text/Regular 16px`).
   * Nom du porteur (`Dominique FAVRE`, `Text/Regular 16px`) et logo `VISA`.
2. **`Buttons CB_base` (INSTANCE × 2, `143px × 39px` chacun) :** Deux boutons côte à côte espacés de `8px` en dessous de la carte (marge supérieure `16px`), fond blanc `--cbdetail-action-bg` (`#FFFFFF`), ombre légère, contenant chacun une icône `16px × 16px` (`rafraichir`, `Plus`) et un libellé `Caption/Regular 14px`.

## Propriétés & Variantes officielles
* **`Component` :** `Default`
* **`cardNumberLast4` (string) :** 4 derniers chiffres de la carte (ex. `"6773"`).
* **`holderName` (string) :** Nom et prénom du porteur (ex. `"Dominique FAVRE"`).
* **`network` (`VISA` | `Mastercard` | `CB`) :** Réseau de paiement affiché.
* **`cardTier` (`Classic` | `Premier` | `Infinite` | `Black`) :** Habillage visuel de la carte.
* **`onChangeCard` & `onAddOption` :** Callbacks des deux boutons inférieurs.

## Dimensions & Tokens appliqués
* **Dimensions globales (`Libapp_CB Detail`) :** `308px × 231px`
* **Visuel carte (`CB_base`) :** `286px × 176px`
* **Boutons inférieurs (`2× Buttons CB_base`) :** `143px × 39px` chacun, espacement `8px`, icônes `16px × 16px`
* **Typographie :**
  * Numéro masqué & Titulaire : `Text/Regular 16px`
  * Libellés boutons actions : `Caption/Regular 14px`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Masquer systématiquement les 12 premiers chiffres de la carte (`**** **** **** XXXX`).
  * Conserver l'alignement centré de la carte (`286px`) au-dessus des deux boutons (`2 × 143px + 8px = 294px`).
* **À éviter :**
  * Ne jamais afficher le cryptogramme CVV directement sur ce visuel sans authentification forte.

