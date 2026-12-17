# Libapp_MessageInfo

## Rôle
Encart d'information contextuelle. **Une seule version : Info.** Il n'existe ni succès, ni avertissement, ni danger, ni neutre, ni variante sans icône. Le titre, les liens et la fermeture sont facultatifs.

## Anatomie
* Icône info officielle (`AppIcon name="info"`, 24 px, `--messageinfo-icon`), alignée en haut à gauche.
* Titre facultatif Montserrat Bold 16/22 px (`--messageinfo-title-text`), dans la même colonne que le texte et les liens.
* Texte Source Sans Pro Regular 16/22 px, couleur `--messageinfo-text` (texte secondaire).
* Liens facultatifs `links` : libellé et callback `onClick`, affichés par ButtonLink en gris SemiBold souligné, empilés à 16 px et inclus dans le fond bleu. Les libellés longs se replient sans troncature.
* Croix de fermeture facultative en haut à droite (24 × 24 px, `--messageinfo-close-icon`), affichée seulement si `onDismiss` est fourni ; nom accessible « Fermer l'information » (`dismissLabel`).

## Tokens
`--messageinfo-bg` (bleu très clair), `--messageinfo-border` (contour bleu 1 px), `--messageinfo-radius` (12 px), `--messageinfo-padding` (16 px), `--messageinfo-gap` (16 px entre icône et texte, entre les contenus et entre les liens), `--messageinfo-font-size`, `--messageinfo-line-height`, `--messageinfo-title-weight`, `--messageinfo-body-weight`, `--messageinfo-title-text`.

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
