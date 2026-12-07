# Composant : Libapp_MessageInfo

## Rôle & Contexte d'usage
Encart d'information contextuelle ou d'alerte légère affiché directement dans le flux d'un formulaire ou d'un écran de synthèse (ex. encart bleu clair avec icône `i` *"Indiquez les crédits du co-emprunteur, à l'exclusion des crédits contractés avec l'emprunteur."* observé dans le *Simulateur de financement*).

## Anatomie
*(Planche PDF présentant les icônes de statut `i` — cotes détaillées `[À confirmer]`)*
1. **Conteneur encart (`InfoContainer`) :** Fond teinté clair selon la sémantique (`info-light` `#E1F5FE`, `success-light` `#E6F4E9`, `neutral` `#FBFBFB`), coins arrondis (`8px` à `12px`), `padding: 12px 16px`.
2. **Icône de statut (`StatusIcon`, `20px × 20px` à `24px × 24px`) :** Pictogramme circulaire `i` (`--color-icon-status-info` `#0072B9`) aligné en haut à gauche du texte.
3. **Contenu textuel (`ContentStack`) :**
   * **Titre optionnel (`Title`) :** `Heading/H4` (`Montserrat SemiBold 14px`).
   * **Message (`Description`) :** `Caption/Regular` (`Source Sans Pro Regular 14px`), couleur `--color-text-primary` (`#000000`) ou `--color-text-secondary` (`#545454`).

## Propriétés & Variantes officielles
* **`status` :** `info` *(défaut)* | `success` | `warning` | `danger` | `neutral`
* **`title` (string, optionnel) :** Titre court de l'encart.
* **`message` (string) :** Texte explicatif principal.
* **`showIcon` (boolean, défaut `true`) :** Affiche l'icône de statut à gauche.

## Dimensions & Tokens appliqués
* **Largeur :** Fluide (`100%` du conteneur parent, ex. `358px` sur viewport `390px`) `[À confirmer]`
* **Arrondi (`border-radius`) :** `8px` `[À confirmer]`
* **Couleurs :**
  * `status="info"` : fond `var(--messageinfo-info-bg)` (`var(--color-bg-status-info-light)` / `#E1F5FE`), icône `var(--messageinfo-info-icon)` (`var(--color-icon-status-info)` / `#0072B9`)
  * `status="success"` : fond `var(--color-bg-status-success-light)` (`#E6F4E9`), icône `var(--color-icon-status-success)` (`#29873D`)
  * `status="neutral"` : fond `var(--color-bg-status-neutral)` (`#FBFBFB`), icône `var(--color-icon-status-neutral)` (`#545454`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Libapp_MessageInfo` pour expliquer une règle de gestion ou une précision métier juste sous le champ concerné d'un formulaire.
* **À éviter :**
  * Ne pas l'utiliser pour des erreurs bloquantes de saisie (utiliser `Popover error` intégré à `Libapp_Input`).

