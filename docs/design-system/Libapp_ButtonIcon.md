# Composant : Libapp_ButtonIcon

## Rôle & Contexte d'usage
Bouton circulaire compact contenant uniquement une icône (`32px × 32px`), utilisé pour les actions rapides contextualisées (loupe de recherche dans `Libapp_Searchbar`, fermeture, ajout, action rapide sur carte).

## Anatomie
1. **Conteneur circulaire (`CircleButton`) :** `32px × 32px`, `border-radius: 9999px`, `padding: 8px`.
2. **`Icon` (INSTANCE, ex. `Search`) :** Pictogramme centré de `16px × 16px`.
3. **Anneau de focus (`FocusRing` — propriété `Show focus`) :** Contour externe visible pour la navigation clavier.

## Propriétés & Variantes officielles
* **`Style` :**
  * `Primary` *(défaut)* : Fond rouge marque `--buttonicon-primary-bg` (`#E9041E`), icône blanche (`#FFFFFF`).
  * `Secondary` : Fond neutre clair `--buttonicon-secondary-bg` (`#FBFBFB`), bordure `--buttonicon-secondary-border` (`#545454`), icône foncée (`#000000`).
  * `Tertiary` : Fond transparent/neutre sans bordure, icône `--buttonicon-tertiary-icon` (`#545454` ou `#E9041E`).
* **`disabled` (boolean) :** Fond `--buttonicon-bg-disabled` (`#747374`), icône blanche.
* **`Show focus` (boolean, défaut `false`) :** Affiche l'anneau de focus accessible.
* **`ariaLabel` (string — obligatoire) :** Nom accessible décrivant l'action du bouton.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `32px × 32px` (rayon `9999px`)
* **Padding interne :** `8px 8px 8px 8px`
* **Taille de l'icône imbriquée :** `16px × 16px`
* **Couleurs :**
  * `Primary` : `var(--buttonicon-primary-bg)` (`#E9041E`), icône `var(--buttonicon-primary-icon)` (`#FFFFFF`)
  * `Secondary` : `var(--buttonicon-secondary-bg)` (`#FBFBFB`), bordure `var(--buttonicon-secondary-border)` (`#545454`), icône `var(--buttonicon-secondary-icon)` (`#000000`)
  * `Disabled` : `var(--buttonicon-bg-disabled)` (`#747374`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fournir un `aria-label` explicite puisque le bouton ne contient pas de texte visible.
  * Conserver le padding de `8px` autour de l'icône `16px × 16px`.
* **À éviter :**
  * Ne pas insérer de texte à l'intérieur de `Libapp_ButtonIcon`.


## Accessibilité RAAM 1.1
- `aria-label` obligatoire ; la prop `disabled` est ignorée (jamais de bouton désactivé).
