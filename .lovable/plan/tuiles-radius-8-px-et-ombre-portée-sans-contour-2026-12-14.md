# Tuiles : radius 8 px et ombre portée, sans contour

## Ce qui change
1. **GroupTile** (la liste « Mon profil, Sécurité, Paramètres… ») : le contour gris est retiré et remplacé par l'ombre portée officielle (X 0, Y 2, flou 4, noir 12 %). Le radius passe de 12 à **8 px**. Les filets entre les lignes sont conservés.
2. **Tile** (tuile simple) : le contour est retiré, l'ombre est conservée et le radius passe de 12 à **8 px**. L'état « tuile en pointillés » ne change pas.
3. Le catalogue et les maquettes appliquent le changement automatiquement.
4. La documentation et la mémoire indiquent la règle : toutes les tuiles ont un radius de 8 px et une ombre portée, jamais de contour.

## Détails techniques
- `tokens.css` et `tokens.w3c.json` : `--grouptile-radius` passe à 8px, `--grouptile-border-color` est supprimé et remplacé par `--grouptile-shadow: var(--shadow-elevated)`. Ajout de `--tile-radius: 8px` et `--tile-shadow`.
- `LibappGroupTile.tsx` : `border` est remplacé par `shadow-[var(--grouptile-shadow)]`.
- `LibappTile.tsx` : `rounded-[12px]` devient `rounded-[var(--tile-radius)]`, et la bordure de l'état par défaut est retirée.
- Mise à jour des fiches `Libapp_GroupTile.md` et `Libapp_Tile.md`, de la règle `AGENTS.md`, de la mémoire `design/grouptile-visual.md` et de l'index des mémoires.
- Ajout d'un test qui vérifie le radius de 8 px, la présence de l'ombre et l'absence de contour.
- Contrôle visuel dans `/composants#grouptile`.
