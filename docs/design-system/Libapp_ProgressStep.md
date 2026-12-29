# Composant : Libapp_ProgressStep

## Rôle & Contexte d'usage
Indicateur d'avancement multi-étapes (Stepper) affiché immédiatement sous `Libapp_Header` dans les parcours tunnels (ex. `1 Projet` ou `6 Charges` dans le *Simulateur de financement*, `3 Profil` dans *Ouverture de compte*).

## Anatomie
1. **`progress_bar` (INSTANCE × 3, × 4 ou × 5) :** Rangée horizontale de segments de `8px` de hauteur séparés par un espacement de `8px` (chaque barre étant divisée en sous-paliers de progression).
2. **`Title step_base` (INSTANCE — optionnel via `Show Title step`) :** Libellé de l'étape courante sous la barre (ex. `"Étape X"`, `"1 Projet"`), style `Text/Semibold 16px`.

## Propriétés & Variantes officielles
* **`Number step` :** `03` (3 segments), `04` (4 segments), `05` (5 segments).
* **`Show Title step` (boolean, défaut `true`) :** Affiche ou masque `Title step_base` sous les barres.
* **`currentStep` (number) & `stepProgress` (number, `0`–`100`) :** Étape active et pourcentage de complétion de l'étape en cours.
* **`stepTitle` (string) :** Titre affiché sous la barre (ex. `"1 Projet"`).

## Dimensions & Tokens appliqués
* **Hauteur totale :** `72px`
* **Padding :** `16px 18px 18px 18px` (espacement de `8px` entre la barre et le titre)
* **Hauteur des segments `progress_bar` :** `8px` (ex. `3x progress_bar` = `172px × 8px`)
* **Typographie `Title step_base` :** `Text/Semibold 16px`
* **Couleurs :**
  * Segment complété / actif : `var(--progressstep-fill-active)` (`#9F2D62`, prune)
  * Segment à venir : `var(--progressstep-track-default)` (`#F1F1FA` / `#E0E0E0`)
  * Titre étape : `var(--progressstep-title-text)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Placer `Libapp_ProgressStep` directement sous le header blanc des tunnels de souscription ou de simulation.
  * Indiquer le numéro et le nom court de l'étape (`"3 Profil"`).
  * Barre seule (`showTitleStep={false}`) : le composant annonce « Étape n sur total » au lecteur d'écran, et de nouveau à chaque changement d'étape. Ne pas l'ajouter à la main.
* **À éviter :**
  * Ne pas dépasser 5 segments visibles dans `Libapp_ProgressStep`.


## Version mobile (en vigueur)
- Segments remplis en prune `--progressstep-fill-active` (#9F2D62), piste grise `--progressstep-track-default` (#F4F5F6).
- Sous la barre : pastille prune 32 px avec le numéro de l'étape en blanc, titre gras noir, et à droite le compteur gris « n/total » (lu « Étape n sur total »).

Dans le compteur « 1/3 », le numéro courant est **Bold** ; le séparateur et le total restent Regular. La numérotation et le remplissage ne changent pas.
