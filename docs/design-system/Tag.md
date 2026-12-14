# Tag

Seuls **deux tags** existent dans l'app native.

| Variante | Exemple | Rendu |
|---|---|---|
| `variant="highlight"` | « Découvrir » (tuile Wero) | fond prune `--tag-highlight-bg` (#9F2D62), texte blanc, Source Sans Pro Regular 16/22 |
| `variant="neutral"` (défaut) | « Débit différé » | fond gris très clair `--tag-neutral-bg`, texte gris foncé, Source Sans Pro SemiBold 16/22 |

Radius `--tag-radius` (6 px), padding 2 px × 8 px.

```tsx
<Tag variant="highlight" label="Découvrir" />
<Tag label="Débit différé" />
```

À éviter : contour, couleurs rouge/grise/claire, croix de fermeture — ces versions n'existent pas. Le tag noir des bannières Revive appartient à `LibappRevive`.
