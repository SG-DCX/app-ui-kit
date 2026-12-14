# Tag : uniquement les deux tags natifs de l'app

## Les deux tags conservés
1. **Tag mis en avant** (« Découvrir » sur la tuile Wero) : fond prune, texte blanc en Source Sans Pro Regular 16 px, coins arrondis.
2. **Tag neutre** (« Débit différé ») : fond gris très clair, texte gris foncé en Source Sans Pro SemiBold 16 px, coins arrondis.

## Ce qui est retiré
- La version contour (Stroke), les couleurs Red, Grey, Default et Light, et l'option « Fermable » avec sa croix.

## Usages mis à jour
- **Widget, numéro de carte** (« Débit différé ») : tag neutre.
- **Notification ReviveHome** avec tag « Nouveau » : tag mis en avant.
- **Maquette Simulateur** (« ETAPE 2/2 ») : tag neutre.
- **Étape de l'AppTour** dans Tooltips : tag neutre.
- **Repère « Manquant »** des maquettes : il n'est pas un tag de l'app. Il garde son propre style rouge dans `Gaps.tsx` et ne passe plus par `Tag`, comme « À vérifier » et « Prochain ».
- Le tag noir des bannières Revive (« Assurance Auto ») appartient au composant Revive. Il ne change pas.

## Catalogue et documentation
- La section Tag montre les deux tags, chacun avec un texte réel.
- La fiche Tag, les guides, les règles du kit et la mémoire indiquent que seuls ces deux tags existent.

## Détails techniques
- `Tag.tsx` : `variant?: 'highlight' | 'neutral'`, `neutral` par défaut. Les props `type`, `color`, `showClose` et `onClose` sont supprimées. Le composant transmet sa ref et les props du `span`.
- Tokens : nouveau primitif `--primitive-color-plum-700` (#933661, relevé sur votre capture), puis `--tag-highlight-bg/text`, `--tag-neutral-bg` (`grey-100`), `--tag-neutral-text` (`--color-text-secondary`), `--tag-radius` (6 px), `--tag-padding-x` (8 px), `--tag-padding-y` (2 px), `--tag-font-size` (16 px) et `--tag-line-height` (22 px). Les anciens `--tag-red/grey/default/light-*` sont supprimés, en CSS comme en W3C.
- Ajout d'un test : deux variantes uniquement, avec la graisse SemiBold pour le neutre et Regular pour le mis en avant.
- Contrôle à l'écran de `/composants#tag` et du widget comptes.
