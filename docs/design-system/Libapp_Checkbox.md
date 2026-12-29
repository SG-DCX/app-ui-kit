# Composant : Libapp_Checkbox

## Rôle & Contexte d'usage
Case à cocher permettant à l'utilisateur de sélectionner une ou plusieurs options indépendantes ou d'attester d'une condition obligatoire dans un formulaire (ex. *"Je possède un justificatif de domicile à mes nom et prénom"* sur l'écran `Ouverture de compte`).

## Anatomie
1. **`Libapp_Check` (INSTANCE) :** Carré interactif de `24px × 24px` aux coins légèrement arrondis (`4px`), contenant une coche blanche sur fond **vert** lorsqu'il est coché.
2. **`Checkbox label` (TEXT) :** Libellé descriptif en `Text/Regular` (`Source Sans Pro Regular 16px`), couleur `--checkbox-label-text` (`#545454`).
3. **Message d'erreur (`Show Error Message` — conditionnel) :** Texte d'alerte en rouge danger (`--checkbox-error-text` / `#DC0117`).

## Propriétés & Variantes officielles
* **`checked` (boolean) :** État coché (`true`) ou non coché (`false`).
* **`disabled` (boolean) :** État désactivé (texte `--color-text-disabled`, opacité réduite).
* **`showErrorMessage` (boolean) :** Affiche l'état d'erreur (`#DC0117`) et le message explicatif sous la case.
* **`label` (string) :** Texte associé à la case à cocher.

## Dimensions & Tokens appliqués
* **Taille de `Libapp_Check` :** `24px × 24px` (`border-radius: 4px`)
* **Espacement case-libellé :** `8px` (`--checkbox-gap`)
* **Contour :** `2px` (`--checkbox-border-width`, `--checkbox-border-width-error`)
* **Typographie du libellé :** `Text/Regular` — `Source Sans Pro Regular 16/24`
* **Focus :** anneau rouge de 2 px, à 2 px de la case, comme les boutons (`libapp-focus-peer`).
* **Couleurs :**
  * Fond coché : `var(--checkbox-bg-checked)` (`#29873D`). Le rouge est réservé à l’erreur.
  * Fond coché en erreur : `var(--checkbox-bg-checked-error)` (`#DC0117`)
  * Bordure décochée : `var(--checkbox-border-default)` (`#545454`)
  * Bordure erreur : `var(--checkbox-border-error)` (`#DC0117`)
  * Texte libellé : `var(--checkbox-label-text)` (`#545454`)
  * Libellé en erreur : `var(--checkbox-error-text)` (`#DC0117`), avec le message sous la case : jamais la couleur seule.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Rendre l'ensemble de la zone (case `24px` + libellé) cliquable via `<label>` ou `aria-checked`.
  * Formuler le libellé de manière positive et explicite.
* **À éviter :**
  * Ne pas utiliser une checkbox pour un choix exclusif binaire (`Oui` / `Non`) : préférer des boutons radio ou cartes exclusives.


## Bulle d’erreur
Le message d’erreur est présenté sous le champ dans une bulle rose clair sans contour ni ombre, avec une pointe dirigée vers le champ. Les tokens communs `--field-error-*` pilotent le fond, le texte, les espacements et la pointe. Le contour rouge du champ reste visible. Le message conserve `role="alert"` et est relié au champ par `aria-describedby`.
