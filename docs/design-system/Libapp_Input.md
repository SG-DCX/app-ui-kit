# Composant : Libapp_Input

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Champ de saisie universel de l'application Société Générale (DS App — `50 variants`), couvrant la saisie texte standard, les montants financiers (`Inputs price`, `Inputs transfert`), les quantités avec incrémentation (`Quantity`), la recherche (`Search`), les mots de passe (`Password`), les zones multi-lignes (`Textarea`) et les actions intégrées (`Inputs Action`).

## Anatomie
1. **`Atoms/Label` (INSTANCE, `69px × 24px`) :** Libellé supérieur en `Source Sans Pro Regular 16px` (`--input-label-font-weight` = `400`, `--input-label-font-size` = `16px`, couleur `--input-label-text`), accompagné optionnellement de `Etats/Information` (`24px × 24px`).
2. **Conteneur de saisie (`Frame 74`) :** Fond `--input-bg-default` (`#FBFBFB`), bordure `--input-border-default` (`#010035` ou `#545454`), coins arrondis (`4px`), contenant selon le style :
   * **`Préfixe` (optionnel) :** Texte ou icône avant la valeur.
   * **Champ de saisie (`Value` / `Placeholder`) :** `Source Sans Pro SemiBold 16px` (standard) ou `32px` (`Inputs transfert`).
   * **Sufffixe / Devise (`Atoms/Devise`, `Show €`) :** Symbole `€` (`Montserrat Regular 24px` ou `40px`) ou code devise (`SAR`).
   * **Contrôles intégrés :** Boutons `Navigations/Plus` & `Navigations/Moins` (`24px × 24px`), bouton d'action rouge (`Frame 6`, `#E9041E` avec `Services/Loupe_recherche`), ou icône visibilité `Fonctionnel/Oeil`.
3. **Zone inférieure (conditionnelle) :**
   * **`Helper` (`Source Sans Pro Regular 12px`) :** Texte d'aide sous le champ.
   * **Compteur (`1/100`) :** Pour la variante `Textarea`.
   * **`Molecules/Popover error` (`288px × 63px`) :** Encart d'erreur rouge (`#DC0117`) lorsque `States="Error"`.

## Propriétés & Variantes officielles
* **`Styles` :** `Field` *(défaut)* | `Search` | `Quantity` | `Password` | `Inputs transfert` | `Inputs price` | `Inputs Action`
* **`States` :** `Default` *(défaut)* | `Disabled` | `Filled` | `Focus` | `Hover` | `Error` | `Helper` | `ReadOnly` | `Valid` | `Textarea` | `Show`
* **`Devise` (boolean) :** Affiche le sélecteur/code devise (ex. `SAR`).
* **`Show Devise` / `Show €` (boolean) :** Affiche le symbole monétaire `€`.
* **`Préfixe` (boolean) :** Affiche un préfixe textuel devant le placeholder.

## Dimensions & Tokens appliqués
* **Largeurs de référence :** `288px` (`Field`, `Search`), `296px` (`Inputs price`, `Password`), `224px` (`Quantity`), `172px`–`180px` (`Inputs transfert`)
* **Hauteurs totales (avec label) :** `80px`–`88px` (standard), `112px`–`136px` (avec `Helper`), `144px`–`167px` (avec `Popover error`)
* **Couleurs :**
  * Fond : `var(--input-bg-default)` (`#FBFBFB`)
  * Bordure défaut / focus : `var(--input-border-default)` (`#010035`)
  * Texte saisi : `var(--input-text-filled)` (`#545454` ou `#000000`)
  * Placeholder : `var(--input-text-placeholder)` (`#999999`)
  * Disabled : `var(--input-text-disabled)` (`#DCDCDC`)
  * Erreur : `var(--input-border-error)` (`#DC0117`), contour de `2px` (`--input-border-width-error`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Styles="Inputs price"` pour la saisie de montants dans un formulaire (ex. montant d'acquisition `450 000 €`) et `Styles="Inputs transfert"` pour la saisie centrale d'un virement.
  * Afficher systématiquement un message explicite dans `Popover error` lorsque `States="Error"`.
* **À éviter :**
  * Ne jamais remplacer le label supérieur par un simple placeholder.


## Accessibilité RAAM 1.1
- Le libellé est relié au champ (`htmlFor`/`id`) ; l'aide et l'erreur sont annoncées via `aria-describedby`, l'erreur via `role="alert"`.
- Texte d'exemple `--input-text-placeholder` = grey-800 (#747374, 4,7:1 sur blanc) ; aide et erreur en 14 px minimum.

## Bouton d’action intégré
Pour Search et Inputs Action, le bouton Rechercher occupe toute la hauteur intérieure du champ et atteint le bord droit, sans espace supérieur ni à droite. Le champ conserve sa marge intérieure à gauche, les arrondis extérieurs et un focus visible sur le bouton.

## Bulle d’erreur
Le message d’erreur est présenté sous le champ dans une bulle rose clair sans contour ni ombre, avec une pointe dirigée vers le champ. Les tokens communs `--field-error-*` pilotent le fond, le texte, les espacements et la pointe. Le contour rouge du champ reste visible. Le message conserve `role="alert"` et est relié au champ par `aria-describedby`.

## Info-bulle optionnelle du libellé
`infoText` ajoute l’icône officielle info grise cerclée de 16 × 16 px, centrée dans une zone cliquable de 24 × 24 px, à côté du libellé Regular 16 px. Un toucher ou Entrée/Espace ouvre une bulle avec pointe, sans déplacer le champ. Échap, un toucher hors de la bulle ou un second toucher sur l’icône la ferme. Le focus revient sur le déclencheur ; le texte d’aide est également relié au champ pour le lecteur d’écran, sans remplacer une éventuelle erreur. Les tokens `--field-info-*` et l’ombre `--shadow-elevated` pilotent le rendu. L’option est absente si `infoText` n’est pas fourni.

`onInfoClick` reste disponible pour les usages existants (ouverture d’un panneau d’aide). Avec `infoText`, il est appelé en complément de l’info-bulle intégrée.

## Présentation du libellé et saisie numérique
`labelPresentation="hidden"` conserve le libellé relié au champ pour les lecteurs d’écran lorsque le titre de l’écran fournit déjà son texte visible. La valeur par défaut est `visible`. `inputMode="numeric"` demande le clavier numérique au navigateur ; `autoComplete` configure l’autocomplétion. `maxLength` s’applique aussi au champ simple. Ces options ne changent pas les variantes ni le statut À vérifier.

## État Valid
`state="Valid"` affiche le pictogramme officiel `check-circle` de 24 px à droite, en `--color-icon-status-success`, et une confirmation accessible « Saisie valide ». Le contour reste neutre, y compris pendant la saisie. Le composant ne décide pas des règles métier : le parent valide sa valeur avant de fournir cet état. Connexion exige exactement huit chiffres ; cette contrainte ne s’applique pas aux autres champs.
