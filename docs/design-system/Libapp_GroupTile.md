# Composant : Libapp_GroupTile

## Rôle & Contexte d'usage
Carte blanche unique (`358px` de large, soit `390px` moins 16 px de marge de chaque côté, comme `Libapp_Tile`) qui regroupe **2 à 7 tuiles navigables** séparées par un filet : listes de menu (Documents, Connexion & Sécurité, Paramètres…), listes de comptes ou de services. À utiliser à la place de plusieurs `Libapp_Tile` empilées dès que les entrées forment un même groupe.

## Anatomie
1. **Visuel tile** (`48px × 48px`, placeholder/icône `32px × 32px`) — masquable. Fond `--grouptile-visual-bg` = `#F1F1FA` (bleu clair DCX, jamais le gris `#F4F5F6`).
2. **Label** : `Heading/H3 14px` (Montserrat Bold).
3. **N°****** / texte descriptif** : `Caption/Regular 14px` (Source Sans Pro) — masquable.
4. **Chevron_right** (`16px × 16px`).
5. **Divider** (`326px × 0px`, 1px) entre deux tuiles (n − 1 filets).

## Propriétés & Variantes officielles (6 variantes)
* **`Number Tile`** : `02` à `07` → `items` (tableau de 2 à 7 `{ title, subtitle?, visual?, onClick? }`, au-delà de 7 tronqué).
* **`Show visuel`** : `true` / `false` → `showVisual` (défaut `true`).
* **`Show text`** : `true` / `false` → `showText` (défaut `true`).
* **`visualVariant`** : `surface` (défaut, carré bleu clair de 48 px avec pictogramme de 32 px) ou `plain` (pictogramme de 24 × 24 px sans fond, page Profil). Fournir le dessin AppIcon à sa taille source de 24 px. Le visuel du Menu conserve son fond.
* Les chevrons sont rendus avec `AppIcon name="chevron-right" variant="compact" size={16}`, dessin droit fourni et graisse de 16 px, sans rotation ni dessin de 24 px réduit par CSS.

## Mesures
| Number Tile | Hauteur | Filets |
|---|---|---|
| 02 | 162px | 1 |
| 03 | 243px | 2 |
| 04 | 324px | 3 |
| 05 | 405px | 4 |
| 06 | 486px | 5 |
| 07 | 567px | 6 |

Espacement visuel-texte `16px` (`--grouptile-gap`), sous-titre noir (`--grouptile-subtitle-text`). Padding conteneur `16px` sur les 4 côtés, rayon `8px`, ombre portée `--shadow-elevated`, jamais de contour, chaque tuile ≈ `80px` (visuel 48px + 16px haut/bas).

## Tokens (`src/tokens.css`, `component.groupTile` dans `tokens.w3c.json`)
`--grouptile-width`, `--grouptile-padding`, `--grouptile-radius`, `--grouptile-bg`, `--grouptile-shadow`, `--grouptile-divider-color`, `--grouptile-title-text`, `--grouptile-subtitle-text`, `--grouptile-visual-bg`, `--grouptile-visual-icon`, `--grouptile-chevron-color`.

Le visuel de tuile utilise `--grouptile-visual-bg` = `{primitive.color.blue.50}` (`#F1F1FA`), la même teinte que les bannières Revive et les accès rapides.

## Accessibilité
* Rendue en liste `<ul>/<li>` ; passer `aria-label` pour nommer le groupe.
* Chaque tuile est un vrai `<button>` avec focus visible (`libapp-focus-text`), zone cliquable ≥ 24px.

## Exemple
```tsx
<LibappGroupTile aria-label="Menu" items={[
  { title: "Documents", subtitle: "RIB • Relevés • Documents à signer", visual: <FileText />, onClick },
  { title: "Paramètres", subtitle: "Notifications • Jauge • Accueil", visual: <Settings /> },
]} />
```

## Chevron droit fourni
Le fichier `src/assets/icons/Chevron_right.svg` est la référence des tuiles : tracé plein inchangé, zone 16 × 16 px, gris du token `--color-icon-secondary`. `AppIcon name="chevron-right" size={16}` et les appels existants `variant="compact"` affichent ce même SVG. Les dessins historiques des autres tailles sont conservés, sans agrandir le nouveau tracé.
