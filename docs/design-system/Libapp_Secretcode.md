# Composant : Libapp_Secretcode

**Statut : Prochain — bientôt développé.** Nouveau composant, pas encore développé en production ; ses exemples et usages en maquettes portent ce statut.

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


## Règles DCX (mise à jour)

- Ronds de 32 px (`--secretcode-dot-size`), espacés de 8 px, avec un contour de 1,5 px lorsqu'ils sont vides. Un rond rempli est noir, avec une grande étoile blanche pleine de 16 px dessinée en vectoriel.
- Remplissage animé (~150 ms) à chaque chiffre ; aucune animation si l'utilisateur réduit les mouvements.
- Effacement : un chiffre à la fois, bouton **jamais désactivé**.
- `state="error"` + `errorMessage` : ronds et icône d'effacement en rouge, message dans la bulle d’erreur partagée (`libapp-field-error`, tokens `--field-error-*`), comme Input, Searchbar et Checkbox, annoncé (`role="alert"`).
- « Valider » n'est jamais désactivé : saisie incomplète → erreur « Saisissez les 6 chiffres… » ; code incorrect → message de l'écran (tentatives restantes). L'erreur disparaît dès qu'on tape ou qu'on efface.
- La logique de validation est dans l'écran ; voir `SecretcodeDemo` et `/maquettes/code-secret`. Le pavé numérique et le clavier sonore ne font pas partie du kit (`<Missing>`).
