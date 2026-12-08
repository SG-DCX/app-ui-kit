# Interrupteurs système (Toggle / Switch)

Règle DCX : utiliser le contrôle natif **iOS ou Android**, plutôt qu’un composant Libapp rouge.

## Version web des maquettes
Le navigateur ne permet pas d’intégrer `UISwitch` (iOS) ou `Switch` (Android) : les maquettes utilisent une adaptation accessible de leur apparence, basée sur Radix Switch. Ce n’est pas un nouveau composant Libapp ; le kit reste à 32 composants. Le badge « Manquant » est retiré pour cette exception système validée.

* iOS : piste 51×31 px, curseur 27 px, vert système à l’état actif.
* Android : référence Material 2, piste 34×14 px, curseur 20 px, teinte système turquoise. Les thèmes Android natifs peuvent varier.
* Zone tactile : au moins 44 px de haut (48 px de large sur Android).
* `Switch` dans `src/components/screens/Gaps.tsx` : `label`, `checked`, `onChange`, `disabled?`, `platform?: 'auto' | 'ios' | 'android'`.
* `auto` détecte Android après affichage ; sinon iOS, conformément au gabarit de référence desktop. Une maquette peut fixer explicitement la plateforme.
* Libellé associé, état `role="switch"` / `aria-checked`, clavier, focus visible, état désactivé et mouvement réduit.
* Couleurs : tokens `--switch-*` dans `tokens.css`, références `systemSwitch` dans `tokens.w3c.json`.

Pour une application mobile native, employer le véritable composant du système ciblé, sans reconstituer son apparence.