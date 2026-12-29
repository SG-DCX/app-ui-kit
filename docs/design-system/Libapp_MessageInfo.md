# Composant : Libapp_MessageInfo

## Rôle
Encart d'information contextuelle. **Une seule version : Info.** Il n'existe ni succès, ni avertissement, ni danger, ni neutre, ni variante sans icône. Le titre, les liens et la fermeture sont facultatifs.

## Anatomie
* Icône info officielle (`AppIcon name="info"`, 24 px, `--messageinfo-icon`), alignée en haut à gauche.
* Titre facultatif Montserrat Bold 16/22 px (`--messageinfo-title-text`), dans la même colonne que le texte et les liens.
* Texte Source Sans Pro Regular 16/22 px, couleur `--messageinfo-text` (texte secondaire).
* Liens facultatifs `links` : libellé et callback `onClick`, affichés par ButtonLink en gris SemiBold souligné 14 pt (14 px dans l’aperçu mobile), interligne 20 px, dans une zone tactile d'au moins 24 px de haut, espacés de 12 px et inclus dans le fond bleu. Les trois liens du Menu tiennent chacun sur une ligne à 390 px. Sur écran plus étroit ou texte agrandi, les libellés peuvent se replier sans troncature.
* Croix officielle `AppIcon name="close" size={16}`, centrée dans une cible de fermeture facultative 24 × 24 px en haut à droite (`--messageinfo-close-icon`), affichée seulement si `onDismiss` est fourni ; nom accessible « Fermer l'information » (`dismissLabel`).

## Tokens
`--messageinfo-bg` (bleu très clair), `--messageinfo-border` (contour bleu 1 px), `--messageinfo-radius` (12 px), `--messageinfo-padding` (16 px), `--messageinfo-gap` (16 px entre icône et texte, et entre les contenus), `--messageinfo-font-size`, `--messageinfo-line-height`, `--messageinfo-title-weight`, `--messageinfo-body-weight`, `--messageinfo-title-text`, `--messageinfo-link-font-size`, `--messageinfo-link-line-height`, `--messageinfo-link-min-height` (24 px), `--messageinfo-link-gap` (12 px), `--messageinfo-close-artwork-size`.

## Usage
```tsx
<LibappMessageInfo message="Ce nom vous sera rappelé lors de la validation de vos prochaines opérations." />
<LibappMessageInfo message="…" onDismiss={() => setVisible(false)} />
<LibappMessageInfo
  title="Rubriques déplacées"
  message="Découvrez où elles se trouvent désormais"
  links={[{ label: "Retrouver Wero", onClick: openWero }]}
  onDismiss={() => setVisible(false)}
/>
```
Largeur adaptée à l'écran, posé dans le contenu avec 16 px de marge latérale. `role="note"`.

Le Menu réutilise ce composant pour « Rubriques déplacées », avec `onDismiss` et un nom de fermeture explicite. Le titre, le texte et les trois liens sont portés par MessageInfo à l’intérieur du même fond et contour bleus ; ne pas signaler ce composant comme manquant.

## À éviter
* Réintroduire des statuts colorés ou placer les liens hors de l’encart.
* Utiliser MessageInfo pour une erreur de champ (voir bulles d'erreur) ou une confirmation (voir Toaster).

La fermeture est dans la première rangée uniquement ; elle ne réduit pas la largeur du texte ni des liens situés dessous.
