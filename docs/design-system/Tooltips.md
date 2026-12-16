# Composant : Tooltips (App tour)

## Rôle & Contexte d'usage
Bulle d'aide contextuelle ou d'étape de visite guidée (*App tour*) pointant vers un élément précis de l'interface grâce à une flèche directionnelle (`Arrow`), affichant un compteur d'étapes (`Libapp_Tag` ex. `"1/2"`), un titre, un texte explicatif et un bouton d'action (`Libapp_Button` ex. `"Suivant"`).

## Anatomie
1. **`Arrow` :** pointe triangulaire centrée sur le bord indiqué par `position` (`Top` | `Bottom` | `Left` | `Right`).
2. **Rangée du haut :** titre à gauche (Montserrat Bold 16/22 px, 2 lignes max, `--tooltip-title-text`) et croix de fermeture 24 × 24 px à droite (« Fermer l'aide »).
3. **Texte d'accompagnement :** Source Sans Pro Regular 16/22 px, 2 lignes max, `--tooltip-body-text`, 8 px sous le titre.
4. **Rangée du bas (16 px sous le texte) :** compteur d'étapes à gauche sur fond tag neutre — **numéro de l'étape en gras**, « /total » en regular (ex. **1**/3), annoncé « Étape 1 sur 3 » — et bouton `LibappButton` primary `sm` 120 × 36 (« Suivant ») à droite.

## Propriétés
* `title`, `description` (2 lignes max chacun), `step` (défaut 1), `totalSteps` (compteur masqué sans valeur), `ctaLabel` (défaut « Suivant »), `position`, `onNext`, `onClose` (affiche la croix).

## Dimensions & Tokens
* Largeur `--tooltip-width` (265 px), coins `--tooltip-radius` (12 px), marges `--tooltip-padding` (16 px), ombre `--tooltip-shadow` (= `--shadow-elevated`), sans contour.
* Fond bulle et flèche : `--tooltip-bg-default`.
* Typographie : `--tooltip-title-font-size` / `--tooltip-title-line-height`, `--tooltip-body-font-size` / `--tooltip-body-line-height`.
* Espacements : `--tooltip-text-gap` (8 px), `--tooltip-footer-gap` (16 px), `--tooltip-close-size` (24 px).

## Usage
```tsx
<Tooltips title="Le titre peut passer sur deux lignes" description="Un texte d'accompagnement qui peut passer sur deux lignes" step={1} totalSteps={3} position="Top" onNext={next} onClose={close} />
```

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le titre et le texte d'accompagnement à **2 lignes maximum** chacun pour respecter la hauteur de `180px`.
  * Toujours permettre de quitter le tour guidé via la croix `Cross` (`24px × 24px`) en haut à droite.
* **À éviter :**
  * Ne pas afficher plusieurs tooltips simultanément sur le même écran.

