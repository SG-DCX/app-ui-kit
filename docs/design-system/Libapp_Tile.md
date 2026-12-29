# Composant : Libapp_Tile

## Rôle & Contexte d'usage
Tuile de liste polyvalente de l'application mobile (`358px` de large), utilisée pour afficher :
1. Une **opération bancaire** (`CompteDetail` / `Autres_depenses`) sans pictogramme ni emplacement réservé à gauche, avec libellé, sous-texte/date et montant aligné à droite (`- 46,65 €`).
2. Un **bénéficiaire ou contact** (`Tile Avatar`) avec avatar circulaire à initiales (`64px × 64px`, ex. `"AZ"`), titre, sous-titre et chevron droit (`16px × 16px`).
3. Une **entrée d'assistance / SoBot** (`SoBot`) avec le pictogramme officiel `AppIcon name="chat"` dans un visuel carré (`48px × 48px`), titre (`"Besoin d'aide ?"`), sous-titre (`"Posez-moi une question"`) et chevron droit (`16px × 16px`).

## Anatomie
1. **Conteneur tuile (`TileContainer`, `358px` de large) :** Fond blanc (`#FFFFFF`), coins arrondis (`8px`, `--tile-radius`), ombre portée (`--tile-shadow`), sans contour, `padding: 16px`.
2. **Slot gauche (`LeadingSlot`) :**
   * `CompteDetail` / `CompteDetail À venir` : aucun pictogramme ni espace réservé.
   * `Avatar` (pour `Type: Tile Avatar`) : `64px × 64px`
   * `Visual tile` (pour `Type: SoBot`) : `48px × 48px`
3. **Slot central (`TextStack`) :**
   * `Title` / `Label` : `Heading/H3 14px` ou `Heading/H4 14px` (`Montserrat Bold/SemiBold 14px`).
   * `Subtitle` / `N°*****` : `Caption/Regular 14px` (`Source Sans Pro Regular 14px`).
4. **Slot droit (`TrailingSlot`) :**
   * `Amount` (`Heading/H4 14px`) pour les opérations financières.
   * `Chevron_right` (`16px × 16px`) pour les tuiles navigables (`Tile Avatar`, `SoBot`).

## Propriétés & Variantes officielles
* **`Type` :**
  * `Simple` (`358 × 54 px`) : entrée navigable sur une ligne, sans pictogramme ni montant, chevron officiel de 16 px. Utilisée pour Informations légales.
  * `CompteDetail` / `CompteDetail À venir` (`358px × 76px`) : Opération bancaire avec montant à droite (opération à venir : bordure pointillée, fond blanc, sans ombre ni opacité réduite, pour garder un contraste d'au moins 4,5:1).
  * `Tile Avatar` (`358px × 96px`) : Tuile contact/bénéficiaire avec avatar `64px × 64px` et chevron.
  * `SoBot` (`358px × 80px`) : Tuile d'aide conversationnelle avec le pictogramme officiel `chat` dans un visuel `48px × 48px` et chevron. Aucun dessin générique de remplacement.
* **`title`, `subtitle` (string) :** Textes principaux et secondaires.
* **`amount` (string, optionnel) :** Montant formaté (pour `CompteDetail`).
* **`avatarInitials` (string, optionnel) :** Initiales affichées dans l'avatar circulaire (pour `Tile Avatar`).

## Dimensions & Tokens appliqués
* **Largeur :** `358px` (viewport `390px` avec marges latérales de `16px`)
* **Hauteurs officielles :** `76px` (`CompteDetail`), `80px` (`SoBot`), `96px` (`Tile Avatar`)
* **Padding interne :** `16px 16px 16px 16px`
* **Espacement visuel-texte :** `16px` (`--tile-gap`)
* **Textes :** titre Montserrat Bold 14/22, SemiBold pour les opérations (`CompteDetail`, `CompteDetail À venir`) ; sous-titre noir (`--tile-subtitle-text`)
* **Avatar :** fond gris foncé `--tile-avatar-bg` (`#333333`), initiales Montserrat Bold 24/32
* **Tailles visuels :** `48px × 48px` (SoBot), `64px × 64px` (Avatar), `16px × 16px` (`Chevron_right`)
* **Chevron :** `AppIcon name="chevron-right" variant="compact" size={16}` pour toutes les tuiles concernées ; utiliser le dessin droit fourni, sans rotation ni réduction CSS d’un dessin plus grand.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Type="CompteDetail À venir"` (contour pointillé) pour distinguer visuellement les opérations à venir / en cours de traitement des opérations comptabilisées.
* **À éviter :**
  * Ne pas combiner un montant chiffré et un chevron sur la même ligne si cela réduit la lisibilité du libellé de l'opération.


## Chevron droit fourni
Le fichier `src/assets/icons/Chevron_right.svg` est la référence des tuiles : tracé plein inchangé, zone 16 × 16 px, gris du token `--color-icon-secondary`. `AppIcon name="chevron-right" size={16}` et les appels existants `variant="compact"` affichent ce même SVG. Les dessins historiques des autres tailles sont conservés, sans agrandir le nouveau tracé.

## SoBot : présentation plain
`visualVariant="surface"` reste le défaut, avec carré coloré. `visualVariant="plain"` conserve le pictogramme source à 32 px sans fond ni carré, dans une tuile de 64 px (32 px + deux retraits de 16 px), comme sur Contact. Fournir le dessin via leadingIcon ; les autres types ne changent pas. Ne pas utiliser cette option pour ajouter un pictogramme aux comptes.


## Pictogramme de fin (`trailingIcon`)

`trailingIcon` remplace le chevron droit par un pictogramme officiel, par exemple `<AppIcon name="chevron-up" size={24} />` sur le volet replié « Poser une question à SG IA » de la jauge. Sans cette prop, le chevron fourni de 16 px reste affiché.

## Opérations d'un compte (CompteDetail)
`leadingIcon` affiche un visuel à gauche du libellé et `amountTone="positive"` un montant reçu en vert (`--tile-amount-positive`). Les pastilles colorées de catégorie n'ont pas encore de dessin officiel : les signaler Manquant dans les maquettes.
