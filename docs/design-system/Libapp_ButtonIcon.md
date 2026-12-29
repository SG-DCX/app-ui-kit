# Composant : Libapp_ButtonIcon

## Rôle & Contexte d'usage
Bouton circulaire compact contenant uniquement une icône (`32px × 32px`), utilisé pour les actions rapides contextualisées (loupe de recherche dans `Libapp_Searchbar`, fermeture, ajout, action rapide sur carte). Avec la propriété `label`, il prend une variante « avec texte » : la pastille reste identique et un libellé s'affiche dessous, comme sur les quickaccess (actions `Demander`, `QR code`, `Envoyer` du `Libapp_Widget` Wero).

## Anatomie
1. **Conteneur circulaire (`CircleButton`) :** `32px × 32px`, `border-radius: 9999px`, `padding: 8px`.
2. **`Icon` (INSTANCE, ex. `Search`) :** Pictogramme centré de `16px × 16px`.
3. **Anneau de focus (`FocusRing` — propriété `Show focus`) :** Contour externe visible pour la navigation clavier. Rond sur le bouton seul ; avec libellé, contour arrondi autour de la pastille et du texte, à 4 px (`--offset-focus-text`).
4. **`Label` (TEXT — propriété `label`, optionnelle) :** Libellé centré sous la pastille, espacé de `8px`, SemiBold `16px` ; pastille 56 × 56 à ombre portée `--shadow-elevated`, sans contour, picto 32 × 32 (mêmes mesures que les quickaccess).

## Propriétés & Variantes officielles
* **`Style` :**
  * `Primary` *(défaut)* : Fond rouge marque `--buttonicon-primary-bg` (`#E9041E`), icône blanche (`#FFFFFF`).
  * `Secondary` : Fond neutre clair `--buttonicon-secondary-bg` (`#FBFBFB`), bordure `--buttonicon-secondary-border` (`#545454`), icône foncée (`#000000`).
  * `Tertiary` : Fond transparent/neutre sans bordure, icône `--buttonicon-tertiary-icon` (`#545454` ou `#E9041E`).
* **`disabled` (boolean) :** Fond `--buttonicon-bg-disabled` (`#747374`), icône blanche.
* **`Show focus` (boolean, défaut `false`) :** Affiche l'anneau de focus accessible.
* **`ariaLabel` (string — obligatoire sans `label`) :** Nom accessible décrivant l'action du bouton.
* **`label` (string — optionnelle) :** Variante « avec texte ». Le libellé s'affiche sous la pastille et devient le nom accessible du bouton ; `aria-label` n'est alors pas nécessaire.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `32px × 32px` (rayon `9999px`)
* **Marge intérieure :** `--buttonicon-padding` (8 px), taille `--buttonicon-size` (32 px)
* **Taille de l'icône imbriquée :** `16px × 16px`
* **Couleurs :**
  * `Primary` : `var(--buttonicon-primary-bg)` (`#E9041E`), icône `var(--buttonicon-primary-icon)` (`#FFFFFF`)
  * `Secondary` : `var(--buttonicon-secondary-bg)` (`#FBFBFB`), bordure `var(--buttonicon-secondary-border)` (`#545454`), icône `var(--buttonicon-secondary-icon)` (`#000000`)
  * `Disabled` : `var(--buttonicon-bg-disabled)` (`#747374`)
* **Variante avec libellé :** écart pastille / texte `var(--buttonicon-label-gap)` (`8px`), taille `var(--buttonicon-label-font-size)` (`16px`, SemiBold), pastille `var(--buttonicon-label-size)` (`56px`), picto `var(--buttonicon-label-icon-size)` (`32px`), ombre `var(--buttonicon-label-shadow)`, aucun contour, couleur `var(--buttonicon-label-text)`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Sans `label`, toujours fournir un `aria-label` explicite puisque le bouton ne contient pas de texte visible.
  * Conserver le padding de `8px` autour de l'icône `16px × 16px`.
  * Pour une action accompagnée d'un texte (rangée d'actions du widget Wero), utiliser la prop `label` plutôt que d'ajouter un texte à côté du bouton.
* **À éviter :**
  * Ne pas insérer de texte à l'intérieur de `Libapp_ButtonIcon` : le libellé se place sous la pastille, jamais dans le cercle.
  * Ne pas cumuler `label` et `aria-label` : le texte visible suffit à nommer le bouton.

## Accessibilité RAAM 1.1
- Avec `label`, le nom accessible vient du texte visible (critère « étiquette dans le nom ») ; sans `label`, `aria-label` est obligatoire.
- La prop `disabled` est ignorée (jamais de bouton désactivé).
