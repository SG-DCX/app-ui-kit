# Composant : Libapp_Searchbar

## Rôle & contextes

Champ de recherche en forme de pilule, décliné dans les deux versions des références DCX :

1. **Header rouge (`context="header"`)** : champ blanc sans contour externe, placé dans l’en-tête rouge. Aucun titre ni info-bulle au-dessus du champ.
2. **Fond blanc (`context="standalone"`, défaut)** : champ blanc avec contour gris. Le titre au-dessus est facultatif ; il utilise la typographie Regular 16 px et peut recevoir l’aide `infoText`.

Les deux versions sont présentées côte à côte dans le catalogue `/composants`, vides puis avec une saisie pour montrer la croix d’effacement.

## Anatomie et dimensions

- **Pilule** : hauteur `48px` (`--searchbar-height`), largeur fluide, rayon `--searchbar-radius`.
- **Saisie** : placeholder explicite, par exemple « Rechercher une opération » ; le curseur utilise `--searchbar-caret-color`.
- **Loupe** : bouton circulaire rouge de `32 × 32px` (`--searchbar-action-size`), icône blanche, toujours visible.
- **Effacement** : bouton circulaire de `32 × 32px`, visible seulement lorsqu’une valeur est saisie. Fond gris clair `--searchbar-clear-bg`, croix foncée de `16 × 16px`, aucun contour.
- **Espacements** : `8px` entre les boutons (`--searchbar-action-gap`) et `8px` de retrait à droite (`--searchbar-action-inset`). Le centrage dans la pilule de 48 px laisse 8 px au-dessus et au-dessous des boutons.
- **Retrait gauche du texte** : `16px`.
- **Texte saisi et exemple** : Source Sans Pro Regular 16/24.

La règle du bouton d’action pleine hauteur et affleurant le bord droit concerne les styles **Search / Inputs Action de LibappInput**, pas les boutons circulaires de Searchbar.

## Propriétés et comportement

- `value`, `onChange`, `placeholder` : saisie contrôlée et texte indicatif.
- `label` : titre facultatif sur fond blanc ; jamais affiché dans le header. Sans titre visible, le placeholder fournit le nom accessible, sauf si un `label` est transmis.
- `infoText` : aide facultative associée au titre sur fond blanc seulement.
- `onSubmit` : recherche lancée par la loupe ou par Entrée.
- `onClear` : notification après effacement ; le focus revient dans le champ.
- `state="error"` et `errorMessage` : contour danger et bulle d’erreur partagée.
- Les boutons ont un focus visible et des noms accessibles « Lancer la recherche » et « Effacer la recherche ».

## États et accessibilité

- Le bouton d’effacement apparaît dès qu’au moins un caractère est saisi et disparaît après effacement.
- Le contour actif et le contour d’erreur restent pilotés par `--searchbar-border-active` et `--searchbar-border-error`.
- Le titre visible est un vrai `label` relié au champ. L’aide et l’erreur sont associées par `aria-describedby`.
- La version header conserve un nom accessible même sans titre affiché.

## Bulle d’erreur

Le message est présenté sous le champ dans une bulle rose clair sans contour ni ombre, avec une pointe dirigée vers le champ. Les tokens communs `--field-error-*` pilotent le rendu. Le message conserve `role="alert"` et est relié au champ.

## Info-bulle optionnelle du libellé

`infoText` ajoute l’icône officielle info grise de 16 × 16 px, centrée dans une zone cliquable de 24 × 24 px, à côté du libellé Regular 16 px. Ouverture au toucher ou au clavier, fermeture par Échap ou hors de la bulle, retour du focus et description accessible du champ. Cette aide ne remplace ni le titre ni une erreur et reste absente du header.
