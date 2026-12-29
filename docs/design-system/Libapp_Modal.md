# Composant : Libapp_Modal

## Rôle & Contexte d'usage
Fenêtre de dialogue modale centrée à l'écran, utilisée pour capter l'attention de l'utilisateur sur une action critique, une confirmation, une alerte métier ou la présentation d'un nouveau service (ex. activation / découverte du service **WERO** visible dans les variantes du PDF).

* **Différence avec `LibApp_Drawer` :** `Libapp_Modal` s'affiche au centre du viewport (`390px`) avec des marges latérales et nécessite une décision explicite (CTA principal / secondaire ou bouton `X`), tandis que `LibApp_Drawer` s'ancre en bas de l'écran pour une action complémentaire. **Pour une information à consulter, utiliser Modal (pop-in), jamais un Drawer.**
* **Comportement :** Bloque toute interaction avec l'écran sous-jacent via l'overlay (`--modal-overlay-bg`) jusqu'à validation ou fermeture.

## Anatomie
1. **Voile d'arrière-plan (`Overlay`) :** Calque sombre plein écran (`--modal-overlay-bg`).
2. **Conteneur de dialogue (`DialogBox`) :** Carte blanche (`--modal-bg-default`) centrée horizontalement et verticalement avec coins arrondis (`8px`).
3. **Bouton de fermeture (`CloseButton` — optionnel) :** Icône croix `X` (`--modal-close-icon`) positionnée en haut à droite, le dessin à 16 px des bords (zone tactile de 32 px à 8 px, `--modal-close-offset`).
4. **Zone visuelle (`MediaSlot` — optionnelle) :** Illustration, pictogramme ou logo partenaire/service centré en haut de la modale (ex. logo `WERO`).
5. **Bloc textuel (`Content`) :**
   * **Titre (`Title`) :** Libellé court et impactant (`--modal-title-text`), centré ou aligné à gauche selon la variante.
   * **Description (`Description`) :** Paragraphe explicatif (`--modal-body-text`).
6. **Zone d'actions (`ActionFooter`) :** Empilement vertical ou côte-à-côte de boutons `Libapp_Button` (ex. bouton primaire rouge `#E9041E` + bouton secondaire contour gris foncé ou tertiaire texte rouge).

## Propriétés & Variantes officielles
*(Planche PDF `Libapp_Modal` présentant 6 déclinaisons visuelles autour du cas d'usage WERO — propriétés détaillées `[À confirmer]`)*
* **`open` (boolean) :** Contrôle l'affichage de la modale.
* **`variant` :**
  * `default` : Titre + description + actions.
  * `with-illustration` : Visuel / badge service (ex. `WERO`) en en-tête + titre + description + actions.
  * `confirmation` : Action principale + action d'annulation secondaire.
* **`showCloseButton` (boolean, défaut `true`) :** Affiche ou masque l'icône `X` en haut à droite.
* **`align` (`center` | `left`, défaut `center`) :** Alignement du bloc titre/description.
* **`trapFocus` (boolean, défaut `true`) :** réservé au catalogue, où la fenêtre s'affiche ouverte dans la page. Ne pas le changer dans un écran.
* **`primaryAction` / `secondaryAction` :** Configuration des boutons d'action (libellé + callback).

## Dimensions & Tokens appliqués
* **Largeur du conteneur :** `342px` à `358px` (soit `390px` moins `16px` à `24px` de marge latérale de chaque côté) `[À confirmer]`.
* **Padding interne :** `24px 20px` `[À confirmer]`.
* **Arrondi (`border-radius`) :** `8px` (`--modal-radius`).
* **Typographie :** titre Montserrat Bold 20/28 (`--modal-title-font-size`), texte Source Sans Pro Regular 16/24 (`--modal-body-font-size`).
* **Espacement interne (`gap`) :** `16px` entre illustration, textes et boutons `[À confirmer]`.
* **Ombre :** `var(--modal-shadow)` (alias de `--shadow-elevated`).
* **Titre et croix :** sans illustration, le titre garde `24px` (`--modal-title-inset`) libres du côté de la croix, et autant à gauche s'il est centré. Un titre long passe à la ligne sans jamais la toucher.
* **Couleurs :**
  * Voile arrière : `var(--modal-overlay-bg)` (bleu nuit à 60 %, `rgba(1, 0, 53, 0.6)`)
  * Fond carte : `var(--modal-bg-default)` (`#FFFFFF`)
  * Titre : `var(--modal-title-text)` (`#000000`)
  * Texte courant : `var(--modal-body-text)` (`#545454`)
  * Icône fermeture : `var(--modal-close-icon)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le contenu à un message unique, clair et actionnable (1 titre court + 2 à 4 lignes de texte max).
  * Utiliser les variantes officielles de `Libapp_Button` (rayon `9999px`) pour les actions en pied de modale.
  * Toujours proposer une sortie claire (bouton `X` ou action secondaire `Plus tard` / `Annuler`) sauf cas bloquant réglementaire.
* **À éviter :**
  * Ne jamais intégrer de longs formulaires ou de tableaux complexes dans une modale centrée.
  * Ne jamais empiler deux modales simultanément.
  * Ne pas dépasser 2 boutons d'action dans le pied de la modale.

## Accessibilité
* À l'ouverture, le focus entre dans la fenêtre et le lecteur d'écran annonce son titre. Il y reste, puis revient au bouton d'origine à la fermeture.
* Échap ferme la fenêtre. La croix fait 32 px.
