# MessageInfo : une seule version, celle de votre capture

## Ce qui change
1. **Un seul statut : Info.** Les statuts succès, avertissement, danger et neutre sont supprimés, de même que le titre et l'option « sans icône ».
2. **Rendu aligné sur votre capture :**
   - fond bleu très clair, contour bleu fin (1 px) et coins arrondis de 12 px ;
   - icône info officielle bleue en 24 px, à gauche et alignée en haut ;
   - texte en Source Sans Pro Regular 16 px, gris secondaire, interligne 22 px ;
   - marges intérieures de 16 px et 16 px entre l'icône et le texte ;
   - largeur adaptée à l'écran, avec 16 px de marge de chaque côté dans les maquettes.
3. **Maquettes :** la maquette Proposition utilisait la version « succès » (« Bonne nouvelle ! Votre projet semble finançable… »). Elle passe en version Info. Les autres maquettes sont déjà en Info.
4. **Catalogue :** il n'y a plus qu'un seul cas, rempli avec un vrai texte, plus un cas avec un texte court.
5. **Documentation :** la fiche MessageInfo, les guides, les règles du kit et la mémoire indiquent cette version unique.

## Détails techniques
- `LibappMessageInfo.tsx` : l'interface est réduite à `message`, `className` et des props `div` étendues. `status`, `title` et `showIcon` sont retirés, ainsi que le type `MessageInfoStatus` et les icônes lucide.
- Tokens : `--messageinfo-bg`, `--messageinfo-border`, `--messageinfo-icon`, `--messageinfo-text` (`--color-text-secondary`), `--messageinfo-radius: 12px`, `--messageinfo-padding` et `--messageinfo-gap` (16 px). Les tokens `success`, `warning`, `danger` et `neutral` sont supprimés, en CSS comme en W3C.
- Les appels de `beneficiaire`, `simulateur-charges` et `proposition` perdent `status`. Ceux de `composants.tsx` aussi, et la constante `statuses` est retirée.
- Ajout d'un test : aucun prop de statut ni de titre, le contour et le fond utilisent les tokens, et le texte est rendu avec l'icône.
- Contrôle visuel dans `/composants#messageinfo` et sur la maquette Bénéficiaire.
