# Composant : Libapp_Toaster

## Rôle & Contexte d'usage
Notification temporaire flottante (*Toast / Snackbar*) affichée en superposition pour confirmer une action utilisateur (ex. *"Virement enregistré"*, *"IBAN copié"*) ou signaler un retour système non bloquant.

* **Accessibilité (RGAA / WCAG — note issue du PDF) :** Le composant ne doit pas bloquer la lecture ni imposer un délai trop court sans possibilité de fermeture ou de persistance accessible (`role="status"` / `aria-live="polite"`), et respecter un contraste minimum de `4.5:1` sur le texte et `3:1` sur les icônes.

## Anatomie
*(Planche PDF `Libapp_Toaster` — détails complémentaires `[À confirmer]`)*
1. **Conteneur flottant (`ToastContainer`) :** Bandeau arrondi (`8px`), fond contrasté selon le statut (`success`, `info`, `warning`, `danger`, `neutral`), ombre portée élevée (`z-index: 60`).
2. **Icône de statut (`StatusIcon`, `24px × 24px`) :** Pictogramme cohérent avec le niveau d'alerte.
3. **Message (`Label`) :** Texte court sur 1 à 2 lignes (`Source Sans Pro Regular 16/24`).
4. **Bouton de fermeture (`CloseButton`, zone tactile de `32px × 32px`, dessin de `16px`) :** Icône `X` permettant de fermer manuellement la notification.

## Propriétés & Variantes officielles
* **`open` (boolean) :** Contrôle la visibilité du toaster.
* **`status` :** `info` par défaut, comme le catalogue ; `success` et `danger` sont les deux autres exemples actuels. Les anciens statuts explicites restent compatibles, sans être utilisés par défaut.
* **`message` (string) :** Texte de la notification.
* **`duration` (number, défaut `5000` ms, `0` pour persistant) :** Délai d'auto-fermeture (désactivable pour conformité accessibilité).
* **`onClose` (callback) :** Fermeture manuelle ou automatique.

## Dimensions & Tokens appliqués
* **Largeur :** `358px` (marges `16px` sur viewport `390px`) `[À confirmer]`
* **Hauteur minimale :** `56px` (`--toaster-min-height`)
* **Marges et espacements :** `12px` de marge intérieure ; `16px` entre pictogramme, texte et croix.
* **Couleurs :**
  * `neutral` / `dark` : fond `var(--toaster-bg-default)` (`#15262D`), texte `var(--toaster-text-inverse)` (`#FFFFFF`)
  * `success` : fond `var(--color-bg-status-success)` (`#29873D`), texte `#FFFFFF`
  * `danger` : fond `var(--color-bg-status-danger)` (`#DC0117`), texte `#FFFFFF`
  * `info` : fond `var(--color-bg-status-info)` (`#0072B9`), texte `#FFFFFF`
  * `warning` : fond `var(--toaster-bg-warning)` (`#D77C09`), texte et pictogrammes **noirs** `var(--toaster-text-on-warning)` : contraste 6,8:1. Ne pas les remettre en blanc (3,1:1).
* **Ombre :** `var(--toaster-shadow)` (alias de `--shadow-elevated`).

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours inclure un bouton de fermeture accessible (`aria-label="Fermer la notification"`, zone tactile `≥ 24px × 24px`).
  * Utiliser `role="status"` (ou `role="alert"` pour `danger`) afin que la notification soit vocalisée par les lecteurs d'écran.
* **À éviter :**
  * Ne pas masquer la `Libapp_Tabbar` de manière permanente : positionner le toaster au-dessus de la barre de navigation (`bottom: 92px`) ou en haut sous le header.

