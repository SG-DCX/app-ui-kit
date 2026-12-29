# Composant : Libapp_AppTour

## Rôle & Contexte d'usage
Écran/modale plein écran d'accueil ou de découverte fonctionnelle (*App Tour / Onboarding*), superposé à l'interface mobile (`390px`) avec un voile sombre teinté bleu nuit (`#010035` à 60% d'opacité).

## Anatomie
1. **`LibappStatusBar` `tone="light"` :** la barre d'état commune à tous les écrans, en blanc sur le voile.
2. **Voile d'arrière-plan (`Overlay`) :** Fond `#010035` à `60%` d'opacité (`--apptour-overlay-bg`).
3. **Carte centrale (`DialogCard`) :** Conteneur blanc (`#FFFFFF`) aux coins arrondis (`16px`) avec padding `16px` / `24px`, contenant :
   * **`Libapp_Icon` (INSTANCE) :** Bouton fermeture `X` en haut à droite.
   * **`Icons/News/Image/Square` (INSTANCE) :** Illustration ou pictogramme centré en en-tête.
   * **`Label` (TEXT) :** Titre principal centré, `Heading` (`Montserrat Bold 20px`), `#000000`.
   * **`Paragraph` (TEXT) :** Texte explicatif centré (`Source Sans Pro Regular 14px`–`16px`), `#545454`.
   * **`Libapp_Button` (INSTANCE × 2) :** Empilement vertical du bouton `Primary` rouge et du bouton `Secondary` contour gris foncé (espacement vertical `16px`).
4. **`LibappHomeIndicator` `tone="light"` :** la barre inférieure commune.

## Propriétés & Variantes officielles
* **`Type` :** `Start` *(défaut)* — écran d'amorce du tour guidé.
* **`title` (string) :** Titre en `Montserrat Bold 20px`.
* **`description` (string) :** Paragraphe explicatif.
* **`primaryAction` & `secondaryAction` :** Actions `Libapp_Button` (`Primary` + `Secondary`).

## Dimensions & Tokens appliqués
* **Viewport :** `390px × 844px` (plein écran mobile)
* **Espacements internes carte :** `16px` entre les blocs, `24px` latéraux boutons
* **Typographie :**
  * `Label` : `Montserrat Bold 20px`, `var(--apptour-title-text)` (`#000000`)
  * `Paragraph` : `Source Sans Pro Regular 14px`, `var(--apptour-body-text)` (`#545454`)
* **Ombre de la carte :** `var(--apptour-shadow)` (alias de `--shadow-elevated`).
* **Couleurs :**
  * Overlay : `var(--apptour-overlay-bg)` (`rgba(1, 0, 53, 0.6)`)
  * Carte : `var(--apptour-card-bg)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Proposer systématiquement une action de fermeture (`X`) ou de report (`Secondary`) dès la première étape du tour guidé.
* **À éviter :**
  * Ne pas afficher la `Libapp_Tabbar` par-dessus `Libapp_AppTour`.

## Accessibilité
* À l'ouverture, le focus entre dans la carte et le lecteur d'écran annonce son titre. Il y reste, puis revient au point de départ à la fermeture.
* Échap ferme la visite. La croix fait `32px` et se nomme « Fermer la visite guidée ».
* `trapFocus` (défaut `true`) est réservé au catalogue.
