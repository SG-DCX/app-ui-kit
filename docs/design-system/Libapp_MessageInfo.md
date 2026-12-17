# Libapp_MessageInfo

## Rôle
Encart d'information contextuelle. **Une seule version : Info.** Il n'existe ni succès, ni avertissement, ni danger, ni neutre, ni titre, ni variante sans icône. Seule option : la fermeture.

## Anatomie
* Icône info officielle (`AppIcon name="info"`, 24 px, `--messageinfo-icon`), alignée en haut à gauche.
* Texte Source Sans Pro Regular 16/22 px, couleur `--messageinfo-text` (texte secondaire).
* Croix de fermeture facultative en haut à droite (24 × 24 px, `--messageinfo-close-icon`), affichée seulement si `onDismiss` est fourni ; nom accessible « Fermer l'information » (`dismissLabel`).

## Tokens
`--messageinfo-bg` (bleu très clair), `--messageinfo-border` (contour bleu 1 px), `--messageinfo-radius` (12 px), `--messageinfo-padding` (16 px), `--messageinfo-gap` (16 px entre icône et texte).

## Usage
```tsx
<LibappMessageInfo message="Ce nom vous sera rappelé lors de la validation de vos prochaines opérations." />
<LibappMessageInfo message="…" onDismiss={() => setVisible(false)} />
```
Largeur adaptée à l'écran, posé dans le contenu avec 16 px de marge latérale. `role="note"`.

Le Menu réutilise ce composant pour « Rubriques déplacées », avec `onDismiss` et un nom de fermeture explicite. Les liens du Menu sont composés séparément sous le message avec `LibappButtonLink` ; ne pas signaler ce MessageInfo comme manquant ni lui ajouter un titre.

## À éviter
* Réintroduire des statuts colorés ou un titre.
* Utiliser MessageInfo pour une erreur de champ (voir bulles d'erreur) ou une confirmation (voir Toaster).
