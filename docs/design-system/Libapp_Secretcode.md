# Composant : Libapp_Secretcode

## Rôle & Contexte d'usage
Indicateur visuel de saisie du code secret à 6 chiffres (authentification forte, validation d'opération sensible, Pass Sécurité) couplé à une touche d'effacement arrière (`Delete`).

## Anatomie
1. **`InputSecretcode` (INSTANCE × 6, `32px × 32px` chacun) :** 6 pastilles circulaires espacées de `8px` :
   * État vide (`Par défaut`) : Cercle contour noir (`1px`), fond transparent.
   * État saisi (`Rempli`) : Disque plein noir (`#000000`) contenant un astérisque blanc `*`.
2. **`Delete` (INSTANCE, `32px × 32px`) :** Bouton d'effacement placé à `16px` à droite du 6e cercle, permettant de supprimer le dernier chiffre saisi.

## Propriétés & Variantes officielles
* **`Stat` (État global) :**
  * `Par défaut` : Aucun chiffre saisi (6 cercles vides).
  * `Rempli` : Un ou plusieurs chiffres saisis (pastilles noires avec `*`).
* **`length` (number, défaut `6`) :** Nombre de caractères du code secret (`6` dans DS App).
* **`filledCount` (number, `0` à `6`) :** Nombre de chiffres actuellement saisis.
* **`onDelete` (callback) :** Déclenché lors du clic sur l'icône `Delete`.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `358px × 32px`
* **Instance `InputSecretcode` (×6) :** `32px × 32px`
* **Instance `Delete` (×1) :** `32px × 32px`
* **Espacements :** `8px` entre chaque cercle `InputSecretcode`, `16px` avant le bouton `Delete`
* **Couleurs :**
  * Pastille remplie : `var(--secretcode-dot-filled-bg)` (`#000000`), astérisque `var(--secretcode-dot-filled-text)` (`#FFFFFF`)
  * Pastille vide : bordure `var(--secretcode-dot-empty-border)` (`#000000`)
  * Icône effacement : `var(--secretcode-delete-icon)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Masquer systématiquement les chiffres saisis par le symbole `*` sur fond plein noir.
  * Annoncer aux lecteurs d'écran la progression de saisie (ex. `"3 chiffres saisis sur 6"`).
* **À éviter :**
  * Ne jamais afficher les chiffres en clair dans `Libapp_Secretcode`.

