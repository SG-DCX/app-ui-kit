# Composant : Libapp_Title

## Rôle & Contexte d'usage
Titre de section standardisé de l'application mobile Société Générale (DS App), utilisé pour structurer les rubriques d'une page (ex. *"Mes comptes courants"*, *"Mon épargne"*, *"Mes raccourcis"*, *"Votre projet immobilier"*), avec un menu contextuel optionnel (`Dots`) sur la variante `H2`.

## Anatomie
1. **`Title` (TEXT) :** Libellé en `Montserrat Bold` (`20px` pour `H1`, `16px` pour `H2`), couleur `--title-text-default` (`#000000`).
2. **`Dots` (INSTANCE, `16px × 16px` — présent sur `Size: H2`) :** Icône trois points verticaux alignée à droite pour ouvrir les options de la section.

## Propriétés & Variantes officielles
* **`Size` :**
  * `H1` : `Heading/H1` (`Montserrat Bold 20px`), dimensions de référence `138px × 28px` (sans `Dots`).
  * `H2` : `Heading/H2` (`Montserrat Bold 16px`), dimensions de référence `273px × 24px` (inclut `1× Dots` `16px × 16px` à droite).
* **`Show détail` (boolean) :** Contrôle l'affichage de détails ou actions complémentaires.
* **`title` (string) :** Texte du titre de section.
* **`onDotsClick` (callback, optionnel) :** Action au clic sur l'icône `Dots`.

## Dimensions & Tokens appliqués
* **Variante `H1` :** Hauteur `28px`, typographie `Heading/H1` (`Montserrat Bold 20px`), couleur `var(--title-text-default)` (`#000000`).
* **Variante `H2` :** Hauteur `24px`, typographie `Heading/H2` (`Montserrat Bold 16px`), couleur `var(--title-text-default)` (`#000000`), icône `Dots` `16px × 16px`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Size="H1"` pour les titres principaux d'écran ou de bloc majeur, et `Size="H2"` pour les en-têtes de sections de listes (`Mes comptes courants`, `Mon épargne`).
* **À éviter :**
  * Ne jamais remplacer la police `Montserrat Bold` par `Source Sans Pro` sur `Libapp_Title`.

