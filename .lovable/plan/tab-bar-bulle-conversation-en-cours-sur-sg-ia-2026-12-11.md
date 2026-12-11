# Tab bar : bulle « conversation en cours » sur SG IA

## Ce qui change
- Nouvel état pour l'onglet SG IA : quand une conversation avec l'IA a été lancée puis refermée mais reste ouverte, une petite bulle rouge arrondie avec trois points blancs (« ••• ») apparaît en haut à droite du pictogramme SG IA, comme sur la capture.
- Cette bulle est différente de la pastille simple (point rouge, sans chiffre). Elle ne contient jamais de chiffre ni de texte.
- Elle s'affiche que l'onglet SG IA soit sélectionné ou non.
- Pour le lecteur d'écran, l'onglet est annoncé « SG IA, conversation en cours ».

## Où le voir
- Catalogue, section Tabbar : nouvel exemple « SG IA, conversation en cours » (accueil sélectionné, bulle sur SG IA).
- Fiche de la tab bar et guides : description de l'état et de son usage (rappeler une conversation non terminée), à ne pas confondre avec la pastille.

## Détails techniques
- `LibappTabbar` : nouvelle prop `assistantConversation?: boolean` (onglet `sobot` uniquement), bulle `data-badge="conversation"` ~22×14 px, `rounded-full`, fond `--tabbar-badge-bg`, trois points `--color-text-inverse`, `aria-hidden`, libellé complété par un `sr-only`.
- Tokens `--tabbar-conversation-badge-*` (taille, points) dans `tokens.css` et `tokens.w3c.json`.
- Test : la bulle n'apparaît que sur SG IA quand la prop est vraie, et le libellé accessible est complété.
