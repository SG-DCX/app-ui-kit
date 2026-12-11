# Code secret : rendu visuel, saisie animée et états d'erreur

## Rendu attendu (d'après vos captures)

- Ronds de 32 px espacés de 8 px, avec un contour gris plus épais (1,5 px) quand ils sont vides.
- Rond rempli en noir, avec une étoile blanche nettement plus grande (environ la moitié du rond) et pleine, dessinée en vectoriel, à la place du petit caractère « * ».
- Bouton d'effacement à droite, toujours actif : il n'est jamais grisé. Quand il n'y a rien à effacer, le toucher est simplement sans effet.
- État erreur : tous les ronds passent au rouge (fond rouge et étoile blanche pour les chiffres saisis, contour rouge pour les ronds vides), l'icône d'effacement passe au rouge, et un message d'erreur rouge sur fond rose clair s'affiche sous les ronds.

## Comportement

- Chaque appui sur le clavier remplit le rond suivant avec une courte animation fluide : le rond se remplit et l'étoile apparaît en grandissant. L'animation est désactivée quand l'utilisateur a demandé à réduire les mouvements.
- L'effacement retire un seul chiffre à la fois, en partant de la fin.
- Le bouton « Valider » reste toujours actif :
  - si la saisie est incomplète, l'état erreur s'affiche avec un message du type « Saisissez les 6 chiffres de votre code secret » ;
  - si le code est incorrect, l'état erreur s'affiche avec le message fourni par l'écran (par exemple « Le code secret saisi est incorrect. Il vous reste x tentatives »).
- Le message d'erreur est annoncé par le lecteur d'écran, et le nombre de chiffres saisis reste annoncé.
- L'erreur disparaît dès que l'utilisateur tape ou efface un chiffre.

## Catalogue et maquette

- `/composants` : états vide, partiel, complet, erreur « incomplet » et erreur « code incorrect », ainsi qu'une démo interactive (clavier, effacement, Valider).
- Nouvelle maquette `/maquettes/code-secret` reproduisant votre écran « Changement code secret ». Le pavé numérique aléatoire et le lien « Activer le clavier sonore » n'existent pas dans le kit : ils seront signalés comme manquants, à moins que vous ne vouliez qu'on les ajoute au kit.

## Détails techniques

- `LibappSecretcode` : `forwardRef`, props `length`, `filledCount`, `onDelete`, `state: 'default' | 'error'`, `errorMessage`. Plus d'attribut `disabled`. Étoile en SVG vectoriel, animation CSS `scale`/`opacity` d'environ 150 ms et `prefers-reduced-motion`.
- La logique « Valider » reste dans l'écran : le composant affiche l'état, l'écran décide de l'erreur. Une démo dans le catalogue illustre le câblage.
- Tokens ajoutés : `--secretcode-dot-size`, `--secretcode-gap`, `--secretcode-dot-border-width`, `--secretcode-star-size`, `--secretcode-error-bg`, `--secretcode-error-border`, `--secretcode-delete-error-icon`, ainsi que le message d'erreur en `--messageinfo` danger ou dans une bulle dédiée. Ils sont ajoutés en CSS et en W3C.
- Mise à jour de la fiche `Libapp_Secretcode.md`, des guides et d'une mémoire `design/secret-code.md`.
- Tests : pas de `disabled` sur l'effacement, un chiffre effacé par appui, ronds en rouge et message annoncé en erreur.
