# Composant : Tag (WIP_Tag)

## Rôle & Contexte d'usage
Étiquette compacte permettant de catégoriser un élément, d'afficher un statut ou un filtre actif, avec possibilité optionnelle de suppression (`Show close`).

## Anatomie
1. **Conteneur pilule/badge (`TagContainer`) :** Fond plein ou bordure contour selon `Type` et `Color`.
2. **`Text tag` (TEXT) :** Libellé en `Caption/Regular` (`Source Sans Pro Regular 14px`).
3. **`Cross` (INSTANCE — conditionnelle via `Show close`) :** Icône croix `X` à droite permettant de retirer le tag.

## Propriétés & Variantes officielles
* **`Type` :**
  * `Filled` *(défaut)* : Fond coloré plein.
  * `Stroke` : Fond transparent avec bordure `1px` colorée.
* **`Color` :**
  * `Red` : Fond `#E9041E` (`Color/background/brand/default`), texte blanc `#FFFFFF` (ou bordure/texte `#E9041E` en mode `Stroke`).
  * `Grey` : Fond `#747374` (`Color/background/brand/disabled`), texte blanc `#FFFFFF`.
  * `Default` : Fond `#F4F5F6` (`Color/background/tag/default`), texte `#545454` (`Color/text/secondary`).
  * `Light` : Fond blanc 80% (`Color/background/brand/inverse`), texte noir `#000000`.
* **`Show close` (boolean, défaut `false`) :** Affiche ou masque l'icône de suppression `Cross`.

## Dimensions & Tokens appliqués
* **Typographie :** `Caption/Regular` — `Source Sans Pro Regular 14px`
* **Rayon de bordure :** `4px` à `9999px` (pill/badge compact) `[À confirmer]`
* **Couleurs :**
  * `Red` : `var(--tag-red-bg)` (`#E9041E`) / `var(--tag-red-text)` (`#FFFFFF`)
  * `Grey` : `var(--tag-grey-bg)` (`#747374`) / `var(--tag-grey-text)` (`#FFFFFF`)
  * `Default` : `var(--tag-default-bg)` (`#F4F5F6`) / `var(--tag-default-text)` (`#545454`)
  * `Light` : `var(--tag-light-bg)` (`rgba(255,255,255,0.8)`) / `var(--tag-light-text)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Show close={true}` uniquement lorsque l'utilisateur peut supprimer le filtre ou critère associé.
  * Conserver des libellés courts (1 à 2 mots).
* **À éviter :**
  * Ne pas utiliser `Tag` comme bouton d'action principal (utiliser `Libapp_Button`).

