# Composant : Libapp_ButtonLink

## Rôle & Contexte d'usage
Lien d'action textuel inline ou autonome permettant de naviguer vers une vue secondaire ou d'afficher un complément d'information (ex. *"Voir la simulation en détail"*).

## Anatomie
1. **`Link Button` (INSTANCE) :** Conteneur horizontal de `24px` de hauteur minimale (conformité zone tactile RGAA).
2. **`label` (TEXT) :** Texte toujours souligné et SemiBold en `Text/SemiBold 16px`.
3. **`icon` (INSTANCE — optionnelle, `24px × 24px`) :** Flèche ou pictogramme positionné à gauche (`Left`) ou à droite (`Right`) avec un espacement de `8px`.

## Propriétés & Variantes officielles
* **`Status Icon` :**
  * `Inactive` *(défaut)* : Texte seul (`80px × 24px` sur libellé standard).
  * `Left` : Icône `24px × 24px` à gauche du texte (`112px × 24px`, gap `8px`).
  * `Right` : Icône `24px × 24px` à droite du texte.
* **`Theme` :**
  * `Default` *(défaut)* : Texte et icône gris secondaire (`--buttonlink-default-text` / `--color-text-secondary`), conformément à la planche fournie.
  * `Dark` : Texte et icône blancs (`--buttonlink-dark-text` / `#FFFFFF`) sur fond sombre ou rouge marque.

## Dimensions & Tokens appliqués
* **Hauteur minimale :** `24px` (exigée par la règle RGAA de zone cliquable)
* **Largeurs de référence :** `80px` (`Status Icon: Inactive`), `112px` (`Status Icon: Left` / `Right`)
* **Espacement icône-texte :** `8px`
* **Icône :** `24px × 24px`
* **Typographie :** `Text/SemiBold 16px`
* **Focus :** anneau en pilule de 2 px, de la couleur du lien, à 4 px du texte (`--focus-ring-width`, `--offset-focus-text`, `--buttonlink-focus-radius`).
* **Couleurs :**
  * `Theme="Default"` : `var(--buttonlink-default-text)` (`--color-text-secondary`)
  * `Theme="Dark"` : `var(--buttonlink-dark-text)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Garantir une hauteur interactive de `24px` minimum même lorsque le lien est inséré dans un bloc de texte.
  * Utiliser `Theme="Dark"` uniquement sur un fond sombre ou rouge (`--color-bg-brand-default`).
* **À éviter :**
  * Ne pas utiliser `Libapp_ButtonLink` pour valider un formulaire principal (utiliser `Libapp_Button` `Primary`).


## Débordement du libellé
Texte et icône restent sur une seule ligne, dans la largeur du parent. Le texte trop long est tronqué avec des points de suspension ; l'icône ne rétrécit pas et le lecteur d'écran conserve le libellé complet.

## Variante avec chevron à droite
ChevronButton n’est pas un composant du kit officiel. Utiliser le même ButtonLink, avec `statusIcon="Right"` et le chevron officiel à la place de l’icône droite. Le texte reste souligné, SemiBold, avec la même couleur que le chevron.

```tsx
<LibappButtonLink
  label="Informations légales"
  statusIcon="Right"
  icon={<AppIcon name="chevron-down" className="-rotate-90" />}
/>
```

La planche `Libapp_ButtonLink.pdf` montre trois présentations : texte seul, icône gauche, icône droite. Le soulignement est permanent, pas réservé au survol.
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.

## Espacement des flèches

Avec `iconType="arrow"` (flèche ou chevron, à gauche ou à droite), l'icône fait 16 px et se place à 4 px du texte (`--button-arrow-gap`). Les autres pictogrammes restent à 8 px (`--button-icon-gap`).
