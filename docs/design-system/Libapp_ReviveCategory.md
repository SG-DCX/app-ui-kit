# Composant : Libapp_ReviveCategory

## Rôle & Contexte d'usage
Carte de relance ou de mise en avant d'univers produit (`Assurances`, `Crédit en cours`, `Donner vie à vos projets`), affichée dans les rubriques de la Home Page (`Emprunter`, `Epargner`, `Assurer`).

## Anatomie
1. **`Mask` (RECTANGLE, `335px × 112px`) :** Fond teinté lavande clair `--revivecategory-bg` (`#F1F1FA` / `Color/background/brand/light`), coins arrondis (`12px`).
2. **Illustration filigrane droite (`Assurance` / `RSE_1-64`) :** Pictogramme décoratif en arrière-plan à droite (ex. parapluie pour Assurances).
3. **`Title` (TEXT) :** Titre de catégorie en `Heading/H2` (`Montserrat Bold 16px`–`18px`), `#000000`.
4. **`Description` (TEXT) :** Accroche courte sur 2 lignes (`Source Sans Pro Regular 14px`), `#545454`.
5. **`Libapp_Button` (INSTANCE, `120px × 34px`) :** Bouton `Primary` rouge (`"Accéder"`) aligné en bas à droite.

## Propriétés & Variantes officielles
* **`Type` :** `Assurances` | `Crédit en cours` | `Projets`
* **`title` (string) :** Titre de la carte.
* **`description` (string) :** Sous-titre descriptif.
* **`ctaLabel` (string, défaut `"Accéder"`) :** Libellé du bouton.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `335px × 112px` (adaptable `100%` dans le conteneur mobile)
* **Bouton intégré :** `120px × 34px` (`Libapp_Button` `sm` `primary`)
* **Couleurs :**
  * Fond : `var(--revivecategory-bg)` (`var(--color-bg-brand-light)` / `#F1F1FA`)
  * Titre : `var(--revivecategory-title-text)` (`#000000`)
  * Description : `var(--revivecategory-body-text)` (`#545454`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Garder une description concise (2 lignes max) à gauche pour ne pas chevaucher le bouton `"Accéder"` à droite.
* **À éviter :**
  * Ne pas utiliser un texte de bouton long : se limiter à un verbe court (`Accéder`, `Découvrir`).

