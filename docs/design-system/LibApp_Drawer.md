# Composant : LibApp_Drawer

## Rôle & Contexte d'usage
Panneau modale coulissant depuis le bas de l'écran (*Bottom Sheet*), superposé à l'écran actif avec un voile d'assombrissement (`--drawer-overlay-bg`).

**Utiliser un drawer quand** une action complémentaire au contexte de la page est attendue de l'utilisateur, sans le faire quitter sa page. Il propose un choix, un paramétrage ou une action ponctuelle, et le contexte reste visible.

**Ne pas utiliser un drawer quand :**
* il n'y a que de l'information à afficher : utiliser une pop-in (`Libapp_Modal`) ;
* l'action est essentielle au parcours, demande beaucoup de contenu, plusieurs actions, un défilement important ou une saisie complexe : utiliser une page dédiée (avec `Libapp_Header`).

| Besoin | Format |
| :--- | :--- |
| Une action complémentaire à réaliser sans perdre le contexte | **Drawer** |
| Une information à consulter | **Pop-in** (`Libapp_Modal`) |
| Une action ou un contenu essentiel, long ou complexe | **Page dédiée** |

* **Écrans types identifiés :** choix d'une valeur (ex. note DPE dans le *Simulateur de financement*), menu de liens `Informations légales` (`Mentions légales`, `Cookies`, `Déclaration d'accessibilité`) ouvert depuis l'écran pré-connexion `Jauge`. Le texte légal lui-même s'ouvre dans une page.
* **Accueil avant connexion :** la tuile « Posez-moi une question » ouvre ce panneau bas, distinct des informations légales ; le contenu actuel est une maquette d'assistance, sans service conversationnel connecté.
* **Comportement :** Bloque l'interaction avec l'arrière-plan tant qu'il est ouvert. Se ferme via le bouton `X` en haut à droite, par glissement vers le bas, par appui sur le voile sombre ou avec la touche Échap.

## Anatomie
1. **Voile d'arrière-plan (`Overlay` / `Backdrop`) :** Couvre l'intégralité du viewport `390px` (`--drawer-overlay-bg`).
2. **Conteneur panneau (`SheetContainer`) :** Panneau gris très clair (`--drawer-bg-default`) ancrée en bas, aux coins supérieurs arrondis (`border-top-left-radius` / `border-top-right-radius`).
3. **Indicateur de glissement (`Handle` — optionnel) :** Pilule horizontale centrée en haut du panneau.
4. **En-tête du Drawer (`DrawerHeader`) :**
   * **Titre (`Title`) :** Libellé principal aligné à gauche (`--drawer-title-text`).
   * **Bouton de fermeture (`CloseButton`) :** Icône croix `X` (`--drawer-close-icon`) alignée à droite, le dessin à 16 px du bord : la zone tactile de 32 px dépasse de 8 px dans la marge.
5. **Zone de contenu (`BodySlot`) :** Contenu libre défilable si nécessaire (liste d'items navigables avec chevrons `>`, options radio ou boutons d'action).
6. **Zone de sécurité iOS (`SafeArea`) :** Marge inférieure réservée à la barre système mobile.

## Propriétés & Variantes officielles
*(Planche Figma complète à confirmer — déduit des usages de l'application)*
* **`open` (boolean) :** Contrôle l'affichage du drawer.
* **`collapsedContent` (ReactNode, optionnel) :** aperçu fixe en bas lorsque le panneau est fermé ; la jauge utilise ce volet replié pour « Posez-moi une question ». Le contenu fournit l'action d'ouverture. Sans cette propriété, le panneau fermé reste invisible.
* **`title` (string, obligatoire) :** Titre du panneau (ex. `"Informations légales"`), annoncé par le lecteur d'écran à l'ouverture.
* **`showTitle` (boolean, défaut `true`) :** `false` masque le titre à l'écran ; il reste lu par le lecteur d'écran.
* **`showHandle` (boolean, défaut `true`) :** Affiche ou masque la poignée supérieure de glissement.
* **`showCloseButton` (boolean, défaut `true`) :** Affiche le bouton `X` en haut à droite. Ne le masquer que si le contenu offre un bouton qui ferme le panneau : le geste seul ne suffit pas.
* **`trapFocus` (boolean, défaut `true`) :** réservé au catalogue, où le panneau s'affiche ouvert dans la page. Ne pas le changer dans un écran.
* **`children` (ReactNode) :** Contenu injecté (liste d'options, réglage court, etc.).

## Dimensions & Tokens appliqués
* **Largeur :** `390px` (100% du viewport mobile).
* **Ombre :** `var(--drawer-shadow)` → `--shadow-drawer` dans les états replié et ouvert : X `2px`, Y `-2px`, flou `13,8px`, étalement `-3px`, noir à `20%`. Cette ombre dédiée ne remplace pas `--shadow-elevated` des tuiles et bannières. Ne pas rogner l’ombre avec un conteneur intermédiaire masquant les débordements.
* **Hauteur :** celle du contenu, sans hauteur fixe ni minimale. Au plus `85vh`, pour garder la page visible derrière ; au-delà (texte agrandi, petit écran), le contenu défile. Un contenu qui défile beaucoup en taille normale relève d'une page dédiée.
* **Arrondis supérieurs :** `16px 16px 0px 0px` (`--drawer-radius-top`).
* **Typographie :** titre Montserrat Bold 20/28 (`--drawer-title-font-size`), texte Source Sans Pro Regular 16/24 (`--drawer-body-font-size`).
* **Padding interne :** `12px` en haut (`--drawer-padding-top`), `16px` sur les côtés (`--drawer-padding-x`), barre système en bas.
* **Poignée (`Handle`) :** `36px × 4px`, rayon `9999px` `[À confirmer]`.
* **Couleurs :**
  * Voile arrière : `var(--drawer-overlay-bg)` (bleu nuit à 60 %, `rgba(1, 0, 53, 0.6)`)
  * Fond panneau : `var(--drawer-bg-default)` (`#FBFBFB`) : les tuiles blanches s’y détachent
  * Titre : `var(--drawer-title-text)` (`#000000`)
  * Texte courant : `var(--drawer-body-text)` (`#545454`)
  * Icône fermeture : `var(--drawer-close-icon)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fournir un moyen explicite de fermer le drawer (bouton `X` en haut à droite et clic sur l'overlay).
  * Limiter le contenu à une tâche ciblée (liste de liens, choix d'une valeur, réglage court).
* **À éviter :**
  * Ne jamais superposer un deuxième `LibApp_Drawer` par-dessus un drawer déjà ouvert.
  * Ne pas afficher `Libapp_Tabbar` par-dessus un drawer ouvert (le drawer doit couvrir la barre de navigation).
  * Éviter les tunnels multi-étapes complets dans un drawer (privilégier une page dédiée avec `Libapp_Header`).
  * Afficher seulement de l'information : utiliser `Libapp_Modal`.

## Geste de fermeture
* Glisser la poignée ou l'en-tête vers le bas : le panneau suit le doigt. Il se ferme au-delà d'un quart de sa hauteur, ou si le geste est rapide ; sinon il revient en place.
* Le contenu garde son propre défilement : le geste ne part pas de lui.
* Le geste double toujours la croix, il ne la remplace pas (RAAM : toute action par geste a une alternative simple).

## Accessibilité
* À l'ouverture, le focus entre dans le panneau et le lecteur d'écran annonce son titre. Il y reste, puis revient au bouton d'origine à la fermeture, ou à l'aperçu replié.
* Échap ferme le panneau. La croix fait `32px`.
* Le retour en place est immédiat si l'utilisateur a réduit les animations.
