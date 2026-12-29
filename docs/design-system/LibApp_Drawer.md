# Composant : LibApp_Drawer

## Rôle & Contexte d'usage
Panneau modale coulissant depuis le bas de l'écran (*Bottom Sheet*), superposé à l'écran actif avec un voile d'assombrissement (`--drawer-overlay-bg`).

* **Écrans types identifiés :** Utilisé pour afficher des menus contextuels secondaires, des sélecteurs d'options (ex. note DPE dans le *Simulateur de financement*), des aides contextuelles (`i`) ou la modale `Informations légales` (`Mentions légales`, `Cookies`, `Déclaration d'accessibilité`) accessible depuis l'écran pré-connexion `Jauge`.
* **Accueil avant connexion :** la tuile « Posez-moi une question » ouvre ce panneau bas, distinct des informations légales ; le contenu actuel est une maquette d'assistance, sans service conversationnel connecté.
* **Comportement :** Bloque l'interaction avec l'arrière-plan tant qu'il est ouvert. Se ferme via le bouton `X` en haut à droite, par glissement vers le bas (*swipe down*) ou par clic sur le voile sombre.

## Anatomie
1. **Voile d'arrière-plan (`Overlay` / `Backdrop`) :** Couvre l'intégralité du viewport `390px` (`--drawer-overlay-bg`).
2. **Conteneur panneau (`SheetContainer`) :** Carte blanche (`--drawer-bg-default`) ancrée en bas, aux coins supérieurs arrondis (`border-top-left-radius` / `border-top-right-radius`).
3. **Indicateur de glissement (`Handle` — optionnel) :** Pilule horizontale centrée en haut du panneau.
4. **En-tête du Drawer (`DrawerHeader`) :**
   * **Titre (`Title`) :** Libellé principal aligné à gauche (`--drawer-title-text`).
   * **Bouton de fermeture (`CloseButton`) :** Icône croix `X` (`--drawer-close-icon`) alignée à droite, le dessin à 16 px du bord : la zone tactile de 32 px dépasse de 8 px dans la marge.
5. **Zone de contenu (`BodySlot`) :** Contenu libre défilable si nécessaire (liste d'items navigables avec chevrons `>`, texte informatif, options radio ou boutons d'action).
6. **Zone de sécurité iOS (`SafeArea`) :** Marge inférieure réservée à la barre système mobile.

## Propriétés & Variantes officielles
*(Planche Figma complète à confirmer — déduit des usages de l'application)*
* **`open` (boolean) :** Contrôle l'affichage du drawer.
* **`collapsedContent` (ReactNode, optionnel) :** aperçu fixe en bas lorsque le panneau est fermé ; la jauge utilise ce volet replié pour « Posez-moi une question ». Le contenu fournit l'action d'ouverture. Sans cette propriété, le panneau fermé reste invisible.
* **`title` (string, optionnel) :** Titre affiché dans l'en-tête du panneau (ex. `"Informations légales"`).
* **`showHandle` (boolean, défaut `true`) :** Affiche ou masque la poignée supérieure de glissement.
* **`showCloseButton` (boolean, défaut `true`) :** Affiche le bouton `X` en haut à droite.
* **`height` (`hug` | `half` | `full`, défaut `hug`) :** Hauteur adaptative au contenu (jusqu'à `90vh` max avec scroll interne).
* **`children` (ReactNode) :** Contenu injecté (liste d'options, formulaire court, texte légal, etc.).

## Dimensions & Tokens appliqués
* **Largeur :** `390px` (100% du viewport mobile).
* **Ombre :** `var(--drawer-shadow)` → `--shadow-drawer` dans les états replié et ouvert : X `2px`, Y `-2px`, flou `13,8px`, étalement `-3px`, noir à `20%`. Cette ombre dédiée ne remplace pas `--shadow-elevated` des tuiles et bannières. Ne pas rogner l’ombre avec un conteneur intermédiaire masquant les débordements.
* **Hauteur :** Dynamique selon le contenu (`min-height: 160px`, `max-height: 85vh`) `[À confirmer]`.
* **Arrondis supérieurs :** `16px 16px 0px 0px` (`--drawer-radius-top`) `[À confirmer]`.
* **Padding interne :** `20px 16px calc(20px + env(safe-area-inset-bottom)) 16px` `[À confirmer]`.
* **Poignée (`Handle`) :** `36px × 4px`, rayon `9999px` `[À confirmer]`.
* **Couleurs :**
  * Voile arrière : `var(--drawer-overlay-bg)` (`rgba(0, 0, 0, 0.4)`)
  * Fond panneau : `var(--drawer-bg-default)` (`#FFFFFF`)
  * Titre : `var(--drawer-title-text)` (`#000000`)
  * Texte courant : `var(--drawer-body-text)` (`#545454`)
  * Icône fermeture : `var(--drawer-close-icon)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fournir un moyen explicite de fermer le drawer (bouton `X` en haut à droite et clic sur l'overlay).
  * Limiter le contenu à une tâche ciblée (liste de liens, choix d'une valeur, explication contextuelle courte).
  * Prévoir un défilement interne (`overflow-y: auto`) si le contenu dépasse `85%` de la hauteur d'écran.
* **À éviter :**
  * Ne jamais superposer un deuxième `LibApp_Drawer` par-dessus un drawer déjà ouvert.
  * Ne pas afficher `Libapp_Tabbar` par-dessus un drawer ouvert (le drawer doit couvrir la barre de navigation).
  * Éviter les tunnels multi-étapes complets dans un drawer (privilégier une page dédiée avec `Libapp_Header`).

