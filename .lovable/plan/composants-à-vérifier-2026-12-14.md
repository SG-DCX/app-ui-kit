# Composants « à vérifier »

Quatre composants ne sont peut-être pas dans le Storybook officiel. Ils passent au statut **« À vérifier »**, et ce statut se voit partout où on les utilise :

- **Input** (champs de saisie)
- **OptionCard** (« Assurance moyens de paiement »)
- **AmountTile** (« Budget », « Objectif »)
- **ProgressBar**

## Ce qui change
1. **Catalogue** : un tag orange « À vérifier dans le Storybook » s'affiche à côté du titre de ces quatre sections. Une phrase précise qu'il faut confirmer que le composant existe avant de l'utiliser.
2. **Maquettes** : chaque usage est entouré d'un cadre en pointillés orange avec le tag « À vérifier : <nom> ». Le principe est le même que pour « Manquant », mais dans une autre couleur. C'est le cas aujourd'hui des champs de la maquette Bénéficiaire.
3. **Documentation** : un avertissement est placé en tête de la fiche de chacun des quatre composants. Une liste « Composants à vérifier » est ajoutée aux guides du kit.
4. **Règle pour les assistants** : quand l'un de ces composants est utilisé, il faut le signaler comme « à vérifier » et le dire dans la réponse. Il sera retiré de la liste une fois son existence confirmée.

## Détails techniques
- `src/lib/unverified-components.ts` : une liste unique (`UNVERIFIED_COMPONENTS`) et un helper `isUnverified`.
- `Gaps.tsx` : nouveau composant `ToVerify` (bordure `--color-border-status-warning`, `Tag` orange), sur le modèle de `Missing`.
- `composants.tsx` : `Section` lit la liste et affiche le tag.
- `maquettes/beneficiaire.tsx` : les `LibappInput` sont enveloppés dans `ToVerify`.
- Mise à jour des fiches `Libapp_Input.md`, `Libapp_OptionCard.md`, `Libapp_AmountTile.md` et `Libapp_ProgressBar.md`, des guides `DESIGN_SYSTEM.md` et `LOVABLE_KNOWLEDGE.md`, d'une règle dans `AGENTS.md` et d'une mémoire.
- Ajout d'un test qui vérifie que la liste contient exactement ces quatre composants.
- Contrôle à l'écran du catalogue et de la maquette Bénéficiaire.
