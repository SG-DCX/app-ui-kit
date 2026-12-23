# Composant : Libapp_ReviveHomeOffers
**Statut : Prochain — bientôt développé.** Comme les autres composants de la famille Revive, cette bannière ne sera pas développée immédiatement ; conserver ce statut au catalogue et dans les maquettes.

## Rôle & Contexte d'usage
Bannière promotionnelle compacte affichée sur la Home Page (`HP` — section *"Les offres du moment : Découvrez vos avantages"*), associant une icône cadeau (`Cadeau`), un titre, un sous-titre et un bouton d'action `"J'en profite"` ou un chevron de navigation.

## Anatomie
1. **Conteneur bannière (`OfferBanner`, pleine largeur) :** Fond `--reviveoffers-bg` (`#F1F1FA` / `Color/background/brand/light`), **sans filet et sans coins arrondis**, avec l'ombre `--shadow-elevated`. Va de bord à bord de l'écran mobile, sans largeur maximale de carte.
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
* **Largeur de référence :** `390px` sur le viewport mobile de référence ; fluide à 100 % de son parent, sans marge extérieure ni largeur maximale.
* **Couleurs :**
  * Fond : `var(--reviveoffers-bg)` (`#F1F1FA`)
  * Bordure : aucune (`--reviveoffers-border: transparent`)
  * Titre : `#000000` (`Montserrat Bold 14px`)
  * Sous-titre : `#545454` (`Source Sans Pro Regular 14px`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Placer `Libapp_ReviveHomeOffers` entre le carrousel des comptes et la liste des comptes courants sur la Home Page.
  * Placer la bannière en dehors des conteneurs à marges latérales : son fond doit atteindre les deux bords de l'écran. La forme sans arrondis est native au composant, pour les deux variantes.
* **À éviter :**
  * Ne pas empiler plusieurs bannières promotionnelles consécutives sur le même écran.
  * Ne pas la transformer en carte arrondie ou la limiter à 350px.

