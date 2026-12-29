# Composant : Libapp_Button

## Rôle & Contexte d'usage
Bouton d'action principal de l'application mobile Société Générale (DS App) permettant de déclencher une action primaire, secondaire ou tertiaire.

* **Écrans types identifiés :**
  * **En bas de formulaire / tunnel :** Empilement vertical, en taille fixe 248 × 48 avec le bouton `Primary` rouge plein (`Continuer`, `Suivant`), suivi du `Secondary` contour gris foncé (`Retour`) et du `Tertiary` rouge sans fond avec icône (`Abandonner ma simulation`, `Terminer plus tard`).
  * **Dans les cartes et en-têtes :** Petite taille `sm` (`120x36`), en `tone="inverse"` blanc sur fond rouge (`J'en profite`) ou dans les modales.
* **Accessibilité (RGAA / WCAG) :** Zone tactile minimale de `24px` de hauteur (en particulier sur `Tertiary`), focus clavier visible (`3:1`), et icône obligatoire sur la variante `Tertiary` pour signifier l'interactivité sans fond ni bordure.

## Anatomie
1. **Conteneur pilule (`ButtonContainer`) :** Forme pilule intégrale (`border-radius: 9999px`) pour les variantes `Primary` et `Secondary`, ou zone cliquable transparente (`min-height: 24px`) pour `Tertiary`.
2. **Icône optionnelle (`IconLeft` / `IconRight`) :** Pictogramme `16px` (obligatoire sur `Tertiary`, optionnel à gauche ou droite sur `Primary` et `Secondary`).
3. **Libellé (`Label`) :** Texte court en `Text/SemiBold 16px` (grandes tailles) ou `14px` (tailles compactes).

## Propriétés & Variantes officielles
* **`variant` :** trois types seulement.
  * `primary` *(défaut)* : bouton plein. `tone="default"` rouge marque, texte blanc ; `tone="inverse"` blanc, texte rouge (sur fond sombre ou rouge).
  * `secondary` : bouton à contour. `tone="default"` contour et texte gris foncé (`#545454`), contour de 2 px (`--button-border-width`) ; `tone="inverse"` contour et texte blancs.
  * `tertiary` : texte seul, sans fond ni contour, rouge (`default`) ou blanc (`inverse`), avec **pictogramme obligatoire** à gauche ou à droite (exigé par le typage).
* **`size` (primary / secondary) :** deux tailles seulement.
  * `lg` *(défaut)* : `48px` de haut, `248px` de large, fixe.
  * `sm` : `36px` de haut, `120px` de large.
* **`width` :** aucune option : largeur et hauteur fixes (248 × 48 ou 120 × 36), jamais modifiées par le texte. Libellé limité à **22 caractères** (grand) et **10 caractères** (petit), jamais coupé.
* **`iconPosition` :** `left` | `right`.
* **Jamais de bouton désactivé :** la prop `disabled` est ignorée, aucun token désactivé.

## Dimensions & Tokens appliqués
* **Rayon :** `--button-radius` (pilule).
* **Tailles :** `--button-lg-height` / `--button-lg-width` (248 × 48, fixe), `--button-sm-height` / `--button-sm-width` (36 × 120).
* **Marges intérieures :** `--button-lg-padding-x` et `--button-sm-padding-x`, 16 px dans les deux tailles.
* **Typographie :** `Text/SemiBold 16px`.
* **Focus :** anneau de 2 px à 2 px du bouton (`--focus-ring-width`, `--focus-ring-offset`), à 4 px du `tertiary` (`--offset-focus-text`). Rouge (`--color-border-brand-default`) sur fond clair ; **blanc** (`--color-border-inverse`) avec `tone="inverse"`, sur fond rouge ou sombre.
* **Couleurs :** `--button-primary-bg-default` / `--button-primary-text-default`, `--button-primary-inverse-bg` / `--button-primary-inverse-text`, `--button-secondary-border-default` / `--button-secondary-text-default`, `--button-secondary-inverse-border` / `--button-secondary-inverse-text`, `--button-tertiary-text-default`, `--button-tertiary-inverse-text`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Conserver obligatoirement une icône sur `variant="tertiary"` (règle d'accessibilité RGAA du DS App).
  * Garantir une hauteur minimale de `24px` sur toutes les zones cliquables.
  * Hiérarchiser les actions empilées : `Primary` en haut, `Secondary` au milieu, `Tertiary` en bas.
* **À éviter :**
  * Ne jamais afficher un bouton `Tertiary` sous forme de texte seul sans icône.
  * Ne pas juxtaposer deux boutons `Primary` rouges côte à côte.


## Règle DCX
* Le texte des boutons est en **SemiBold (600)**, jamais en Bold. La police Source Sans (`--font-body`) doit être chargée avec la graisse 600 ; le token inclut `Source Sans 3` comme repli pour que le semi-bold réel s affiche.

## Accessibilité RAAM 1.1
- Jamais de bouton désactivé : la prop `disabled` est ignorée, le bouton reste actif et l'écran explique l'erreur après l'appui.

## Largeur et débordement
- Texte et icône toujours sur une seule ligne, icône non réductible.
- Libellé trop long : troncature visuelle avec points de suspension, sans modifier le nom complet annoncé au lecteur d'écran.
- Pas d'option de largeur : 248 × 48 ou 120 × 36, fixes.

```tsx
<LibappButton variant="primary">Valider le virement</LibappButton>
<LibappButton variant="secondary" size="sm">Retour</LibappButton>
```
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.

## Espacement des flèches

Avec `iconType="arrow"` (flèche ou chevron, à gauche ou à droite), l'icône fait 16 px et se place à 4 px du texte (`--button-arrow-gap`). Les autres pictogrammes restent à 8 px (`--button-icon-gap`).
