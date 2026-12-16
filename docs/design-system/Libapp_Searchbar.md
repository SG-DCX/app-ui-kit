# Composant : Libapp_Searchbar

## Rôle & Contexte d'usage
Champ de saisie en forme de pilule (`9999px`) dédié à la recherche instantanée ou filtrée dans l'application mobile Société Générale (DS App).

* **Contextes d'intégration observés :**
  1. **Intégré dans un Header Brand rouge (`--header-brand-bg`) :** Placé à droite du bouton retour `<` dans la barre d'en-tête (ex. recherche d'une opération bancaire : *"Rechercher une opération"*). Le fond blanc du champ contraste directement sur le rouge marque sans nécessiter de bordure noire épaisse.
  2. **Intégré sur fond clair / blanc (`surface`) :** Utilisé en haut d'une page de recherche globale ou d'un annuaire (ex. *"Rechercher un bénéficiaire"*), accompagné d'une bordure contour (`--searchbar-border-default` / `--searchbar-border-active`) et éventuellement d'un libellé supérieur (`Title_base`).
* **Comportement dynamique :** Dès qu'au moins un caractère est saisi, un bouton circulaire d'effacement (`X`) apparaît à gauche du bouton principal loupe (`Libapp_ButtonIcon`) et le curseur rouge marque (`Vector 2109`) indique la position d'édition.

## Anatomie
Selon les 4 structures officielles de la section *Anatomy* :

1. **`Title_base` (INSTANCE — optionnel) :** Libellé supérieur du champ en `Source Sans Pro Regular 16px` (`--input-label-font-weight` = `400`, `--input-label-font-size` = `16px`, couleur `--input-label-text`), avec astérisque obligatoire `*` ou icône d'aide `i` si utilisé comme champ de formulaire, et sous-titre descriptif optionnel. Absent lorsque la searchbar est embarquée dans un header.
2. **Conteneur pilule (`InputContainer`) :** Zone de saisie arrondie (`9999px`) contenant :
   * **`Text` (TEXT) :** Placeholder gris (`#747374`) ou valeur saisie en noir (`#000000`).
   * **`Vector 2109 (Stroke)` (VECTOR) :** Curseur vertical rouge marque (`#E9041E`) visible à l'état focus/saisie.
   * **Bouton d'effacement (`ClearButton` — conditionnel) :** Petit bouton circulaire avec icône `X` apparaissant uniquement lorsque le champ contient du texte.
   * **`Libapp_ButtonIcon` (INSTANCE) :** Bouton d'action circulaire rouge (`#E9041E`) avec icône loupe blanche (`#FFFFFF`) ancré à l'extrémité droite à l'intérieur de la pilule.
3. **`Popover error` (INSTANCE — conditionnel) :** Message d'alerte affiché sous le champ lorsque l'état est `error`.

## Propriétés & Variantes officielles
* **`state` (État visuel) :**
  * `default` : Champ au repos avec `Placeholder` et bouton loupe rouge actif.
  * `typing` / `focus` : Bordure noire marquée (`#000000`), curseur rouge visible (`Vector 2109`), apparition du bouton `Clear` (`X`) dès saisie.
  * `disabled` : Fond grisé (`#F4F5F6`), texte estompé et `Libapp_ButtonIcon` désactivé.
  * `error` : Bordure rouge danger (`#DC0117`) et affichage de l'instance `Popover error` sous le champ.
* **`context` (`header` | `standalone`, défaut `standalone`) :**
  * `header` : Sans `Title_base`, fond blanc pur sur en-tête rouge `--header-brand-bg`, sans bordure externe.
  * `standalone` : Sur fond blanc/gris clair avec bordure contour et `Title_base` optionnel.
* **`showTitle` (boolean, défaut `false`) :** Affiche ou masque l'instance `Title_base` au-dessus du champ.
* **`value` & `placeholder` (string) :** Texte saisi et texte indicatif (ex. `"Rechercher une opération"`).

## Dimensions & Tokens appliqués
* **Largeur :** Fluide (`100%` du conteneur parent, ex. `~326px` à côté d'un chevron `<` dans un viewport `390px`, ou `358px` en pleine largeur avec marges `16px`) `[À confirmer]`.
* **Hauteur du champ pilule :** `44px` à `48px` `[À confirmer]`.
* **Rayon de bordure (`border-radius`) :** `9999px` (`--searchbar-radius`).
* **Padding interne :** `4px 4px 4px 16px` (permettant au bouton circulaire `Libapp_ButtonIcon` de `36px × 36px` de s'imbriquer harmonieusement à droite) `[À confirmer]`.
* **Couleurs :**
  * Fond actif : `var(--searchbar-bg-default)` (`#FFFFFF`)
  * Bordure repos / focus / erreur : `var(--searchbar-border-default)` (`#545454`) / `var(--searchbar-border-active)` (`#000000`) / `var(--searchbar-border-error)` (`#DC0117`)
  * Texte & Placeholder : `var(--searchbar-text-default)` (`#000000`) / `var(--searchbar-text-placeholder)` (`#747374`)
  * Curseur : `var(--searchbar-caret-color)` (`#E9041E`)
  * Bouton loupe (`Libapp_ButtonIcon`) : `var(--searchbar-action-bg-default)` (`#E9041E`) + icône `var(--searchbar-action-icon)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Afficher systématiquement le bouton circulaire `X` (`Clear`) dès que l'utilisateur a saisi au moins un caractère afin de faciliter la réinitialisation sur mobile.
  * Conserver le bouton circulaire rouge `Libapp_ButtonIcon` à l'intérieur de l'extrémité droite de la pilule.
  * Utiliser un placeholder explicite commençant par un verbe d'action (*"Rechercher une opération"*, *"Rechercher un bénéficiaire"*).
* **À éviter :**
  * Ne jamais afficher `Title_base` lorsque `Libapp_Searchbar` est intégré dans `Libapp_Header`.
  * Ne pas utiliser de coins carrés ou faiblement arrondis : le composant est strictement en forme de pilule (`9999px`).
  * Ne pas masquer le bouton loupe pendant la saisie (il reste à droite du bouton `X`).


## Bulle d’erreur
Le message d’erreur est présenté sous le champ dans une bulle rose clair sans contour ni ombre, avec une pointe dirigée vers le champ. Les tokens communs `--field-error-*` pilotent le fond, le texte, les espacements et la pointe. Le contour rouge du champ reste visible. Le message conserve `role="alert"` et est relié au champ par `aria-describedby`.

## Info-bulle optionnelle du libellé
`infoText` ajoute l’icône officielle info grise cerclée de 16 × 16 px, centrée dans une zone cliquable de 24 × 24 px, à côté du libellé Regular 16 px. Un toucher ou Entrée/Espace ouvre une bulle avec pointe, sans déplacer le champ. Échap, un toucher hors de la bulle ou un second toucher sur l’icône la ferme. Le focus revient sur le déclencheur ; le texte d’aide est également relié au champ pour le lecteur d’écran, sans remplacer une éventuelle erreur. Les tokens `--field-info-*` et l’ombre `--shadow-elevated` pilotent le rendu. L’option est absente si `infoText` n’est pas fourni.

L’info-bulle du libellé est réservée à `context="standalone"` ; aucun libellé ni déclencheur supplémentaire dans un en-tête.
