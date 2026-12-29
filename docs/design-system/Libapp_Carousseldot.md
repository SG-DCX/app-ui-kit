# Composant : Libapp_Carousseldot

## Rôle & Contexte d'usage
Indicateur de pagination interactive permettant de visualiser la position courante et de naviguer directement entre les éléments d'un carrousel horizontal (ex. cartes de comptes sur la Home Page `HP`, offres du moment, cartes bancaires ou diapositives d'onboarding).

* **Règle d'accessibilité fondamentale :** Ce composant **n'est pas** un simple indicateur décoratif. Chaque point doit être un véritable bouton interactif (`<button>`), focusable au clavier, doté d'un nom accessible explicite et d'une différenciation visuelle qui ne repose pas uniquement sur la couleur (variation de taille ou de forme entre l'état actif et inactif).
* **Alternative recommandée :** Au-delà de 10 éléments, remplacer les points par un compteur textuel (`"1 sur 12"`) et des flèches de navigation explicites.

## Anatomie
1. **Conteneur de pagination (`Container`) :** Liste sémantique (`<ul>` ou `role="tablist"`) avec label accessible (`aria-label="Pagination du carrousel"`), regroupant horizontalement les points.
2. **`Libapp_Dot` (INSTANCE × N, défaut `6` dans la spec Figma) :** Élément unitaire interactif composé :
   * **Zone tactile (`TouchTarget`) :** `32px × 32px` garantissant l'accessibilité mobile.
   * **Indicateur visuel (`DotVisual`) :** Pastille centrée dont l'état actif se distingue par sa couleur marque (`#E9041E`) **et** sa taille/forme.
   * **Label accessible (`aria-label` ou texte masqué `sr-only`) :** Ex. `"Aller à l'élément 2 sur 3"` ou `"Aller à la diapositive 2"`.

## Propriétés & Variantes officielles
* **`Component` (Variant) :**
  * `Default` : Configuration standard horizontale (de 2 à 10 points).
* **`totalItems` (number) :** Nombre total de diapositives/cartes dans le carrousel (de `2` à `10`).
* **`activeIndex` (number) :** Index (base `0`) de l'élément actuellement affiché dans le carrousel.
* **`onSelect` (callback `(index: number) => void`) :** Synchronise le changement de slide lors du clic ou de l'activation clavier (`Entrée` / `Espace`).
* **`itemLabelPrefix` (string, défaut `"Aller à l'élément"`) :** Préfixe utilisé pour générer le nom accessible de chaque point (`"Aller à l'élément X sur Y"`).

## Dimensions & Tokens appliqués
* **Largeur du conteneur :** `212px` pour 6 points, `356px` pour 10 : la rangée tient dans les marges d'un écran de `390px`. Sur un écran plus étroit, les zones tactiles se resserrent jusqu'à `24px` (`--carouseldot-touch-size-min`).
* **Hauteur du conteneur :** `33px`
* **Instance `Libapp_Dot` (×6) :** `32px × 32px` (zone tactile unitaire)
* **Espacement entre les points (`gap`) :** `4px` (calculé : `(212 - 6 × 32) / 5 = 4px`)
* **Couleurs & États :**
  * Actif (`aria-current="true"`) : `var(--carouseldot-bg-active)` (`#E9041E`) + agrandissement visuel
  * Inactif (`default`) : `var(--carouseldot-bg-inactive)` (`rgba(0, 0, 0, 0.4)`)
  * Focus clavier (`focus-visible`) : anneau commun `libapp-focus`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser exclusivement de vrais éléments `<button>` à l'intérieur d'un conteneur explicite (`<ul aria-label="Pagination du carrousel">`).
  * Maintenir une synchronisation bidirectionnelle stricte entre l'index du slide affiché et `aria-current="true"` sur le dot actif.
  * Fournir un nom accessible clair sur chaque bouton (ex. `aria-label="Aller à l'élément 2 sur 3"`).
  * Différencier l'état actif et inactif par la **taille ou la forme** en plus de la couleur (ex. point actif plus large ou en pilule).
  * Si le carrousel défile automatiquement (WCAG), prévoir un bouton Play/Pause et stopper le défilement au survol ou au focus clavier.
* **À éviter :**
  * Ne jamais utiliser de simples `<div>` ou `<span>` non focusables.
  * Ne jamais utiliser `Libapp_Carousseldot` comme simple indicateur visuel sans interaction ni label accessible.
  * Ne jamais s'appuyer uniquement sur un changement de couleur pour indiquer le point actif.

