# Espacement des pictogrammes du header : 24 px

Sur votre capture, les pictogrammes du header (contact, notifications, déconnexion) occupent chacun une zone de 24 × 24 px, avec **24 px entre eux** (au lieu de 8 px aujourd'hui).

## Ce qui change
1. Écart entre deux pictogrammes du header : 8 → **24 px**, sur toutes les versions du header (accueil avec rubriques, titre avec retour, recherche et menu).
2. Les zones restent en 24 × 24 px, à 16 px du bord de l'écran.
3. Dans les headers avec un titre centré, la colonne des actions s'élargit pour contenir deux pictogrammes et leur écart de 24 px. La colonne de gauche s'élargit autant, pour que le titre reste centré.
4. Catalogue et maquettes : tous profitent de la correction, car ils utilisent le même header.
5. Documentation, règles du kit et mémoire passent de 8 px à 24 px.

## Détails techniques
- `--header-icon-gap` : `var(--primitive-dimension-24)`, ou 24px si ce primitif n'existe pas, dans `tokens.css` et `tokens.w3c.json`.
- `LibappHeader.tsx` : les colonnes latérales fixes de `w-[88px]` sont remplacées par une largeur calculée (2 × `--header-icon-size` + `--header-icon-gap`), exposée dans le token `--header-side-width`.
- Mise à jour de `header-icon-zones.test.ts`, `Libapp_Header.md`, `LOVABLE_KNOWLEDGE.md`, de la règle dans `AGENTS.md` et de la mémoire `design/header-icon-zones.md`.
- Vérification par mesure Playwright : écart de 24 px entre les pictogrammes du header d'accueil.
