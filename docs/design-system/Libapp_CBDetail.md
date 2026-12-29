# Composant : Libapp_CB Detail

## Rôle & Contexte d'usage
Bloc visuel principal de l'écran `Cartes` affichant le visuel réaliste de la carte bancaire du client (`CB_base` : logo Société Générale, visuel carte, réseau `CB` / `VISA`, 4 derniers chiffres masqués `**** **** **** 6773`, nom du titulaire) accompagné de deux boutons d'action rapides en dessous (`Changer ma carte`, `Ajouter une option`).

## Anatomie
1. **`CB_base` / `CB` (INSTANCE, `286px × 176px`) :** Visuel de la carte bancaire aux coins arrondis (`12px`), affichant :
   * Logo Société Générale et réseau `CB` en haut.
   * Numéro masqué (`**** **** **** 6773`).
   * Nom du porteur (`Dominique FAVRE`) et logo `VISA`.
2. **Actions :** deux `Libapp_ButtonAction` de largeur égale, espacés de `8px`, à `16px` sous la carte.

## Propriétés & Variantes officielles
* **`Component` :** `Default`
* **`lastFourDigits` (string) :** 4 derniers chiffres de la carte (ex. `"6773"`).
* **`holderName` (string) :** Nom et prénom du porteur (ex. `"Dominique FAVRE"`).
* **`cardType` (`CardType`) :** l'une des sept illustrations officielles de [Cartes.md](./Cartes.md), sans reconstitution. Le numéro masqué et le titulaire restent sous l’image, sans recouvrir les marques.
* **`network` (`VISA` | `Mastercard`) :** compatibilité : sans `cardType`, sélectionne Visa ou Mastercard.
* **`onChangeCard` & `onAddOption` :** Callbacks des deux boutons inférieurs.

## Dimensions & Tokens appliqués
* **Dimensions globales (`Libapp_CB Detail`) :** largeur `308px`, hauteur adaptative avec les informations sous l’illustration.
* **Visuel carte (`CB_base`) :** `286px × 176px`
* **Actions :** `36px` de haut au minimum, voir [Libapp_ButtonAction.md](./Libapp_ButtonAction.md).
* **Typographie :** tous les textes à `14/22px` (Caption) : numéro et titulaire en Regular, actions en SemiBold.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Masquer systématiquement les 12 premiers chiffres de la carte (`**** **** **** XXXX`).
  * Conserver l'alignement centré de la carte (`286px`) au-dessus des deux actions.
* **À éviter :**
  * Ne jamais afficher le cryptogramme CVV directement sur ce visuel sans authentification forte.

## Accessibilité
Le lecteur d'écran lit « Carte se terminant par 6773 » au lieu des astérisques.
