# Composant : Libapp_OptionCard

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Carte horizontale pleine largeur (`390px × 112px`) présentant une option ou fonctionnalité de carte bancaire (ex. *Options Crédit*, *Options e-Carte Bleue*, *Paiement sans contact*), son état de souscription (*Non souscrit* / *Actif*), un visuel illustratif à gauche et une action ou flèche à droite.

## Anatomie
1. **`Card_base` (INSTANCE, `390px × 112px`) :** Conteneur surface blanc (`#FFFFFF`).
2. **`Image base` (INSTANCE, `128px × 112px`) :** Visuel illustratif ancré à gauche de la carte.
3. **Zone centrale :**
   * **`Option` (TEXT) :** Titre de l'option (ex. `"Options Crédit"`, `"Paiement sans contact"`), `Heading/H4 14px` (`Montserrat SemiBold 14px`), `#000000`.
   * **`Information` (INSTANCE, `16px × 16px` — optionnel) :** Icône d'aide `i` à côté du titre.
   * **`Status` (TEXT) :** État (`"Non souscrit"` ou `"Actif"`), `Caption/Regular 14px`, `#545454` ou `#29873D`.
   * **`Bullets base` (`47px × 22px`) :** Badge ou indicateur de statut.
4. **Action droite :** Bouton lien `"Découvrir"` (`Text/SemiBold 16px`, `99px × 24px`) ou icône chevron/flèche `Libapp_icon` (`24px × 24px`).

## Propriétés & Variantes officielles
* **`Type` :** `Crédit` | `eCarte Bleue` | `Sans Contact`
* **`Status` :** `Non souscrit` (affiche CTA `"Découvrir"`) | `Active` / `Actif` (affiche badge/statut actif + chevron).
* **`title` (string) :** Nom de l'option.
* **`onAction` (callback) :** Action au clic sur `"Découvrir"` ou sur la carte.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `390px × 112px`
* **Zone image gauche (`Image base`) :** `128px × 112px`
* **Typographie :**
  * Titre : `Heading/H4` — `Montserrat SemiBold 14px`
  * Statut : `Caption/Regular` — `Source Sans Pro Regular 14px`
  * Action `"Découvrir"` : `Text/SemiBold 16px`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Distinguer clairement l'état `Non souscrit` (avec CTA `Découvrir` en rouge marque) de l'état `Actif` (vert succès `#29873D`).
* **À éviter :**
  * Ne pas tronquer le titre de l'option sur plus de 2 lignes.

