# Composant : Libapp_ReviveHomeOffers

## Rôle & Contexte d'usage
Bannière promotionnelle compacte affichée sur la Home Page (`HP` — section *"Les offres du moment : Découvrez vos avantages"*), associant une icône cadeau (`Cadeau`), un titre, un sous-titre et un bouton d'action `"J'en profite"` ou un chevron de navigation.

## Anatomie
1. **Conteneur carte (`OfferBanner`, `350px` de large) :** Fond blanc `--reviveoffers-bg` (`#FFFFFF` / `Color/background/status/neutral/light`), bordure claire `--reviveoffers-border` (`#F1F1FA` / `Color/border/base/light`), coins arrondis (`12px`).
2. **`Cadeau` / `Libapp_Icon` (INSTANCE) :** Pictogramme cadeau à gauche.
3. **Bloc texte :**
   * **`Title` (TEXT) :** `"Les offres du moment"`, `Heading/H3` (`Montserrat Bold 14px`), `#000000`.
   * **`Subtitle` (TEXT) :** `"Découvrez vos avantages"`, `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
4. **Action droite :** `Button default` (`"J'en profite"`) ou `Chevron right`.

## Propriétés & Variantes officielles
* **`variant` :** `with-button` (affiche le CTA `"J'en profite"`) | `with-chevron` (affiche `Chevron right`).
* **`title` & `subtitle` (string) :** Textes de la bannière.
* **`ctaLabel` (string, défaut `"J'en profite"`) :** Libellé du bouton.

## Dimensions & Tokens appliqués
* **Largeur de référence :** `350px` (avec marges latérales `20px` sur viewport `390px`)
* **Couleurs :**
  * Fond : `var(--reviveoffers-bg)` (`#FFFFFF`)
  * Bordure : `var(--reviveoffers-border)` (`#F1F1FA`)
  * Titre : `#000000` (`Montserrat Bold 14px`)
  * Sous-titre : `#545454` (`Source Sans Pro Regular 14px`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Placer `Libapp_ReviveHomeOffers` entre le carrousel des comptes et la liste des comptes courants sur la Home Page.
* **À éviter :**
  * Ne pas empiler plusieurs bannières promotionnelles consécutives sur le même écran.

