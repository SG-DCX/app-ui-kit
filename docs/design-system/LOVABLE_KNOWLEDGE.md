# DESIGN SYSTEM — SOCIÉTÉ GÉNÉRALE MOBILE (DS App)
> **Instructions maîtres pour Lovable (React + TypeScript + Tailwind CSS + Design Tokens W3C DTCG)**
> Ce document constitue la référence unique d'architecture mobile (`390px`), d'assemblage des écrans et d'utilisation des **34 composants du kit** de l'application mobile Société Générale (DS App).

---

## 1. Architecture Globale & Gabarit Mobile (`390px`)

**Exception documentation :** `/notice` et `/icones` sont des pages web larges dans la continuité de `/kit-ui-app`, sans cadre mobile. Le cadre de 390 px reste réservé aux aperçus de l’application et aux exemples mobiles. Les pictogrammes du sommaire Kit UI App utilisent `--color-icon-primary` (noir).

* **Viewport de référence :** `390px × 844px` (mobile iOS standard). Sur desktop, toujours centrer l'application dans un conteneur mobile de `max-w-[390px]` avec ombre portée externe.
* **Fond de page global :** `var(--color-bg-default)` (`#FBFBFB`), sur lequel reposent les surfaces cartes `var(--color-bg-surface)` (`#FFFFFF`).
* **Polices officielles :**
  * **Titres & Montants (`--font-heading`) :** `'Montserrat', sans-serif` (Bold `700` / SemiBold `600`).
  * **Corps de texte, libellés & légendes (`--font-body`) :** `'Source Sans Pro', sans-serif` (Regular `400` / SemiBold `600`).
* **Règles strictes d'utilisation des Tokens :**
  * **Ne jamais utiliser de valeurs hexadécimales en dur** dans les composants ou pages : utiliser exclusivement les variables CSS `var(--...)` définies dans `src/index.css` (`tokens.css`).
  * **Accessibilité RGAA / WCAG :**
    * Zone cliquable minimale de `24px × 24px` partout (notamment sur `Libapp_Button` `tertiary` et `Libapp_ButtonLink`) ; règles transverses dans le skill `ctx-app-mobile`.
    * Le bouton `Libapp_Button` `tertiary` doit **toujours** comporter une icône.
    * Focus clavier visible obligatoire sur tous les éléments interactifs, avec les classes communes de `tokens.css` et jamais un anneau écrit à la main. Anneau de 2 px, **rouge** sur fond clair, **blanc** sur fond rouge ou foncé (`libapp-focus-inverse`, à ajouter).
        * `libapp-focus` : élément plein ou à contour, à 2 px (Button, ButtonIcon, Tile, Checkbox).
        * `libapp-focus-text` : texte ou élément sans fond, à 4 px (Button tertiaire, ButtonLink, Quickaccess, lignes de GroupTile).
        * `libapp-focus-icon` : pictogramme seul, anneau rond à 4 px du dessin (Header, croix de fermeture, œil).
        * `libapp-focus-inset` : éléments collés les uns aux autres, anneau à l'intérieur (Tabs, Tabbar, lignes de Widget).
    * Panneaux et fenêtres (Drawer, Modal, AppTour) : le focus entre à l'ouverture, y reste, revient au bouton d'origine à la fermeture ; Échap ferme. Règle commune : `src/hooks/use-dialog-focus.ts`.
        * Exceptions : l'interrupteur système garde l'anneau bleu ; un champ de saisie signale le focus par son contour.
    * Texte agrandi : un élément qui contient du texte a une hauteur **minimale** (`min-h`), jamais fixe. Le texte passe à la ligne plutôt que d'être coupé. Exception : `LibappButton` (taille fixe DCX). La famille Revive utilise aussi des hauteurs minimales, tout en restant Prochain (refonte en cours).
    * Les points de carrousel (`Libapp_Carousseldot`) doivent être de vrais `<button>` avec `aria-label` explicite et différenciation de taille/forme (pas uniquement de couleur).

---

## 2. Règles d'Assemblage des Écrans Types

### A. Accueil Connecté (`HomePage` — `HP`)
1. **En-tête (`Libapp_Header` `variant="home-tabs"`) :** Bandeau rouge marque (`#E9041E`) avec Status Bar iOS, actions rapides (`Contact`, `Notification`, `Logout`) et instance `Libapp_Tabs` (`Comptes`, `Emprunter`, `Épargner`, `Assurer`). Sticky sur l’accueil : les actions se replient progressivement au scroll descendant et se redéploient à la remontée ; Status Bar et rubriques restent visibles.
2. **Notifications (sans chevauchement) :** Carrousel partagé de notifications d’alerting `Libapp_ReviveHome` (modèle unique) et de bannières `LibappRevive`, placé à `16px` sous le bas du header (aucune superposition, cf. `HomePage_Layout.md`). Les tuiles se balayent horizontalement, ne comportent pas de pastilles de pagination et se ferment individuellement.
3. **Bannière avantages (`Libapp_ReviveHomeOffers`) :** Encart `"Les offres du moment / Découvrez vos avantages"` avec bouton `"J'en profite"`.
4. **Sections de comptes (`Libapp_Widget`) :** Titres `"Mes comptes courants"`, `"Mon épargne"` suivis des tuiles de comptes et soldes.
5. **Raccourcis rapides (`Libapp_Title` `size="H2"` + `Libapp_Quickaccess`) :** Rangée horizontale d'icônes circulaires (`RIB`, `Relevés`, `Budget`, `Bourse`, `WERO`).
6. **Navigation inférieure fixe (`Libapp_Tabbar` `variant="authenticated"`) :** Ancrée en bas (`Accueil`, `Virements`, `Cartes`, `SG IA`, `Menu`). Icônes officielles `NewTabBar-SGIA.pdf` filaires par défaut, pleines noir/rouge à la sélection via `TabbarIcon` (voir `Libapp_Tabbar.md`). Réserver un `pb-[92px]` sur le conteneur défilant.

### B. Détail d'un Compte (`Compte bancaire`)
1. **En-tête blanc (`Libapp_Header` `variant="surface"`) :** Bouton retour `<`, titre `"Compte bancaire"`.
2. **Onglets de solde (`Libapp_Tabs` `type="Détails de compte"` `color="black"`) :** Bascule entre `"Solde indicatif"` et `"Solde à venir"` avec soulignement rouge `#E9041E`.
3. **Actions rapides (`Libapp_Quickaccess`) :** `RIB`, `Relevés`, `Budget`, `Prélèv.`.
4. **Historique des opérations (`Libapp_Tile`) :**
   * Opérations à venir / en cours : `type="CompteDetail À venir"` (bordure pointillée).
   * Opérations comptabilisées : `type="CompteDetail"` (fond blanc `#FFFFFF`, sans pictogramme ni espace réservé à gauche, libellé en `Montserrat SemiBold 14px`, montant à droite).
5. **Navigation inférieure fixe (`Libapp_Tabbar`)**.

### C. Parcours Multi-Étapes / Tunnels (`Simulateur de financement`, `Ouverture de compte`)
1. **En-tête blanc (`Libapp_Header` `variant="surface"`) :** Titre du parcours (`Simulateur de financement` ou `Ouverture de compte`) et bouton fermeture `X` (ou retour `<`).
2. **Barre de progression (`Libapp_ProgressStep`) :** `3`, `4` ou `5` segments de `8px` de hauteur + titre de l'étape courante (`"1 Projet"`, `"3 Profil"`, `"6 Charges"`).
3. **Formulaire séquentiel :**
   * Mention `* Champs obligatoires` en tête.
   * Champs `Libapp_Input` (`Field`, `Inputs price`, `Quantity`), sélecteurs exclusifs (`Oui` / `Non`), cases à cocher `Libapp_Checkbox`, et encarts d'aide métier `Libapp_MessageInfo` (`status="info"`).
4. **Pile d'actions en bas de page (empilée ; taille fixe 248 × 48 ou 120 × 36) :**
   * CTA principal : `Libapp_Button` `variant="primary"` `size="lg"` (`Continuer`, `Suivant`).
   * Action secondaire : `Libapp_Button` `variant="secondary"` `size="md"` (`Retour`).
   * Action d'abandon : `Libapp_Button` `variant="tertiary"` `size="xs"` avec icône (`Abandonner ma simulation`, `Terminer plus tard`).
5. **Tabbar :** Présente (`variant="simulator"` : `Accueil`, `Virements`, `Cartes`, `Contact`, `Autres`) sur les simulateurs intégrés ; **absente** sur les tunnels d'onboarding bloquants (`Ouverture de compte`).

### D. Gestion des Cartes (`Cartes`)
1. **Visuel carte (`Libapp_CB Detail`) :** Carte bancaire (`286×176px`) + 2 boutons d'action côte à côte (`Changer ma carte`, `Ajouter une option`).
2. **Plafonds (`Libapp_AmountTile`) :** Tuiles de plafond de paiement/retrait (`type="details"` ou `type="progress"` avec `Libapp_ProgressBar` intégrée) + bouton `"Augmenter"`.
3. **Options carte (`Libapp_OptionCard`) :** Cartes pleine largeur (`390×112px`) indiquant le statut (`Non souscrit` + `Libapp_ButtonLink` « Découvrir », ou `Actif` vert `#29873D` + chevron).

### E. Pré-connexion (`Jauge`) & Overlays
1. **Écran pré-connexion (`Jauge`) :** En-tête blanc `Libapp_Header` `variant="preconnection"` avec barre de statut noire et logo officiel SG « L’avenir c’est vous » (référence `div.pdf`), sans titre ni actions ; solde masqué/visible, jauge de seuil, bouton inversé `Libapp_Button` `variant="primary-alt"` (`"Accéder à mes comptes"`), liens `Libapp_ButtonLink` avec chevron à droite (`"Aides & urgences"`), tuile `Libapp_Tile` `type="SoBot"`, et ouverture des mentions légales dans un `LibApp_Drawer`.
2. **Modales & Visites guidées :**
   * `Libapp_Modal` : Fenêtre centrée (`max-w-[358px]`, rayon `8px`) pour confirmations et mises en avant de services (ex. `WERO`).
   * `LibApp_Drawer` : Panneau coulissant depuis le bas (*Bottom Sheet*) pour une action complémentaire (choix, réglage, liste de liens). Information seule : `Libapp_Modal`. Contenu long ou essentiel : page dédiée.
   * `Libapp_AppTour` & `Tooltips` : Parcours de découverte fonctionnelle (plein écran `#010035` à 60% ou bulle fléchée `265×180px` avec compteur `"1/2"` composant `Tag` neutral). `TooltipsSpotlight` ajoute à la bulle le voile #010035 à 60 %, une découpe réellement cliquable autour de la cible et les barres système blanches au-dessus du voile.
   * `Libapp_Toaster` : Notification flottante temporaire (`bottom-[92px]`, au-dessus de la `Libapp_Tabbar`).

---

## 3. Index Officiel des 32 Composants Documentés (`src/components/ui/`)

| Catégorie | Nom du composant Figma | Fichier React (`src/components/ui/`) | Fiche Doc (`docs/design-system/`) | Rôle & Dimensions clés |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation & Structure** | `Libapp_Header` | `LibappHeader.tsx` | `Libapp_Header.md` | En-tête mobile `390px` (variantes `home-tabs`, `search-actions`, `logout-only`, `overlap`, `surface`, `preconnection`) |
| **Navigation & Structure** | `Libapp_Tabbar` | `LibappTabbar.tsx` | `Libapp_Tabbar.md` | Barre de navigation basse 5 onglets (`390px × 56px` + Safe Area) |
| **Navigation & Structure** | `Libapp_Tabs` | `LibappTabs.tsx` | `Libapp_Tabs.md` | Onglets horizontaux (`HomePage` 4 onglets `white`, `Détails de compte` 2 onglets `black`) |
| **Navigation & Structure** | `Libapp_ProgressStep` | `LibappProgressStep.tsx` | `Libapp_ProgressStep.md` | Stepper multi-étapes (`3`, `4` ou `5` segments `8px` + titre étape, hauteur `72px`) |
| **Navigation & Structure** | `Libapp_Title` | `LibappTitle.tsx` | `Libapp_Title.md` | Titre de section (`H1` `Montserrat Bold 20px`, `H2` `Montserrat Bold 16px` + `Dots`) |
| **Actions & Boutons** | `Libapp_Button` | `LibappButton.tsx` | `Libapp_Button.md` | Bouton pilule `9999px` (`primary`, `secondary`, `tertiary` ; tons rouge/gris foncé ou blanc ; tailles 240×48 et 120×36 ; `240×48`, `240×40`, `120×34`, `Hug×24`) |
| **Actions & Boutons** | `Libapp_ButtonAction` | `LibappButtonAction.tsx` | `Libapp_ButtonAction.md` | Bouton compact blanc avec pictogramme (`36px` de haut), posé par deux sous un objet (carte bancaire) |
| **Actions & Boutons** | `Libapp_ButtonIcon` | `LibappButtonIcon.tsx` | `Libapp_ButtonIcon.md` | Bouton rond icône seule (`32×32px`, `Primary`, `Secondary`, `Tertiary`) |
| **Actions & Boutons** | `Libapp_ButtonLink` | `LibappButtonLink.tsx` | `Libapp_ButtonLink.md` | Lien d'action textuel (`min-h: 24px`, icône `Left`/`Right`/`Inactive`, thème `Default`/`Dark`) |
| **Actions & Boutons** | `Libapp_Quickaccess` | `LibappQuickaccess.tsx` | `Libapp_Quickaccess.md` | Raccourci circulaire (`56 × 84 px`) avec libellé court |
| **Formulaires & Saisie** | `Libapp_Input` | `LibappInput.tsx` | `Libapp_Input.md` | Champ universel (`Field`, `Search`, `Quantity`, `Password`, `Inputs transfert`, `Inputs price`, `Inputs Action`) |
| **Formulaires & Saisie** | `Libapp_Searchbar` | `LibappSearchbar.tsx` | `Libapp_Searchbar.md` | Pilule de `48px`, deux contextes, titre facultatif, croix grise sans contour et loupe rouge de `32px` |
| **Formulaires & Saisie** | `Libapp_Checkbox` | `LibappCheckbox.tsx` | `Libapp_Checkbox.md` | Case à cocher `24×24px` avec libellé et gestion d'erreur |
| **Formulaires & Saisie** | `Libapp_Secretcode` | `LibappSecretcode.tsx` | `Libapp_Secretcode.md` | Saisie code secret 6 pastilles (`358×32px`) avec bouton `Delete` |
| **Cartes & Tuiles Métier** | `Libapp_Tile` | `LibappTile.tsx` | `Libapp_Tile.md` | Tuile de liste `358px` (`CompteDetail` `76px`, `CompteDetail À venir`, `SoBot` `80px`, `Tile Avatar` `96px`) |
| **Cartes & Tuiles Métier** | `Libapp_GroupTile` | `LibappGroupTile.tsx` | `Libapp_GroupTile.md` | Carte `358px` regroupant 2 à 7 tuiles navigables (visuel `48px`, label H3, texte, chevron) séparées par un filet ; options `showVisual` / `showText`. **À utiliser pour toute liste de tuiles groupées (ex. Menu).** |
| **Cartes & Tuiles Métier** | `Libapp_Widget` | `LibappWidget.tsx` | `Libapp_Widget.md` | Section de la Home : titre H2 + carte (12 types : Epargne, Compte avec cartes rattachées, Crédit, services, Cashback, Wero). |
| **Cartes & Tuiles Métier** | `Libapp_ProfileCard` | `LibappProfileCard.tsx` | `Libapp_ProfileCard.md` | Carte profil du Menu : avatar 64 px, identité navigable, chevron 16 px et dernière connexion. |
| **Cartes & Tuiles Métier** | `Libapp_AmountTile` | `LibappAmountTile.tsx` | `Libapp_AmountTile.md` | Tuile plafond financier (`358px`) avec ventilation ou `Libapp_ProgressBar` et CTA `Augmenter` |
| **Cartes & Tuiles Métier** | `Libapp_CB Detail` | `LibappCBDetail.tsx` | `Libapp_CBDetail.md` | Visuel carte bancaire (`286×176px`) + 2 `Libapp_ButtonAction` (`Changer ma carte`, `Ajouter une option`) |
| **Cartes & Tuiles Métier** | `Libapp_OptionCard` | `LibappOptionCard.tsx` | `Libapp_OptionCard.md` | Carte option carte pleine largeur (`390×112px`) avec photo à gauche et statut `Actif` / `Non souscrit` |
| **Cartes & Tuiles Métier** | `Libapp_ReviveHome` | `LibappReviveHome.tsx` | `Libapp_ReviveHome.md` | Modèle unique d’alerting (316 px de large, 136 px de haut au minimum), date et croix en haut, pictogramme carré, compte et titre |
| **Cartes & Tuiles Métier** | `Libapp_ReviveHomeOffers` | `LibappReviveHomeOffers.tsx` | `Libapp_ReviveHomeOffers.md` | `"Les offres du moment"` : bandeau pleine largeur avec bouton (`banner`) ou carte avec cadeau et chevron (`offer`) |
| **Feedback & Progression** | `Libapp_Jauge` | `LibappJauge.tsx` | `Libapp_Jauge.md` | Jauge de seuil en arc à extrémités arrondies pour la pré-connexion |
| **Feedback & Progression** | `Libapp_ProgressBar` | `LibappProgressBar.tsx` | `Libapp_ProgressBar.md` | Barre de progression linéaire (`288px`, 56 px au minimum) avec `%` en `Montserrat Bold 14px` et piste verte `#29873D` |
| **Feedback & Progression** | `Libapp_Carousseldot` | `LibappCarousseldot.tsx` | `Libapp_Carousseldot.md` | Pagination interactive accessible (`212×33px`, boutons tactiles `32×32px`) |
| **Feedback & Progression** | `Libapp_MessageInfo` | `LibappMessageInfo.tsx` | `Libapp_MessageInfo.md` | Encart d'information contextuelle, version Info unique (fond bleu clair, contour bleu, titre et liens facultatifs) |
| **Feedback & Progression** | `Libapp_Toaster` | `LibappToaster.tsx` | `Libapp_Toaster.md` | Notification flottante temporaire (`358px`, `bottom: 92px`, `56px` de haut au minimum, croix dans une zone de `32×32px`) |
| **Feedback & Progression** | `Tag` (`WIP_Tag`) | `Tag.tsx` | `Tag.md` | Badge/étiquette compacte, 2 variantes seulement (`highlight` prune, `neutral` gris) |
| **Modales & Onboarding** | `Libapp_Modal` | `LibappModal.tsx` | `Libapp_Modal.md` | Modale centrée (`max-w-[358px]`, rayon `8px`, voile bleu nuit à 60 %) |
| **Modales & Onboarding** | `LibApp_Drawer` | `LibAppDrawer.tsx` | `LibApp_Drawer.md` | Panneau coulissant inférieur (*Bottom Sheet*, rayon supérieur `16px`, Safe Area iOS) |
| **Modales & Onboarding** | `Libapp_AppTour` | `LibappAppTour.tsx` | `LibappAppTour.md` | Écran d'accueil tour guidé plein écran (`#010035` à 60%) avec carte centrée et 2 CTA |
| **Modales & Onboarding** | `Tooltips` | `Tooltips.tsx` | `Tooltips.md` | Bulle d'aide fléchée (`265px` de large) avec compteur d'étapes (`1/2`) composé avec `Tag` `neutral`, croix `24×24px` et bouton `Suivant`, puis `Terminer` |

---

## 4. Check-list de Démarrage Rapide dans Lovable

Lors de la création d'un nouveau prototype dans Lovable :
1. Importer les polices Google Fonts **`Montserrat`** (weights `600`, `700`) et **`Source Sans Pro`** (weights `400`, `600`) dans `index.html`.
2. Charger `tokens.css` dans `src/index.css` avant `@tailwind base; @tailwind components; @tailwind utilities;`.
3. Encapsuler toute la vue dans un conteneur mobile centré :
   ```tsx
   <div className="min-h-screen bg-neutral-200 flex justify-center">
     <div className="w-full max-w-[390px] min-h-screen bg-[var(--color-bg-default)] relative flex flex-col shadow-2xl overflow-x-hidden">
       {/* Écran DS App */}
     </div>
   </div>
   ```


---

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




---

# Composant : Libapp_AmountTile

## Rôle & Contexte d'usage
Tuile financière détaillée permettant d'afficher un plafond ou un montant de référence (ex. *Plafond de paiement : 3 000,00 €*, *Plafond de retrait*) accompagné soit d'une ventilation textuelle des sous-plafonds, soit d'une barre de progression (`Libapp_ProgressBar`), d'un bouton d'action (`Libapp_Button` ex. *Augmenter*) et d'un séparateur inférieur (`Divider`).

* **Écrans types :** Onglet `Cartes` (gestion des plafonds de paiement/retrait) et synthèse de limites financières.

## Anatomie
1. **`Title` (TEXT) :** Libellé principal à gauche (ex. `"Plafond de paiement"`), `Heading/H4` (`Montserrat SemiBold 14px`), `#000000`.
2. **`Amount` (TEXT) :** Montant aligné à droite (ex. `"3 000,00 €"`), `Heading/H4` (`Montserrat SemiBold 14px`), `#000000`.
3. **`Periodicity` (TEXT) :** Sous-libellé temporel (ex. `"mensuel (jusqu'au 28/02/2023)"`), `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
4. **Zone centrale (selon `Type`) :**
   * *Variante texte détaillé :* Liste à puces explicative (`Dont : • 770,00 € par jour...`), `Caption/Regular` (`Source Sans Pro Regular 14px`), `#333333` / `#545454`.
   * *Variante jauge :* Instance `Libapp_ProgressBar` (`288px` de large).
5. **`Libapp_Button` (INSTANCE) :** Bouton centré (ex. `"Augmenter"`, variante `secondary`).
6. **`Divider` (INSTANCE) :** Ligne de séparation horizontale en bas de tuile.

## Propriétés & Variantes officielles
* **`Type` :**
  * `details` : Affiche la ventilation textuelle (`Dont : ...`) sous la périodicité.
  * `progress` : Affiche une instance `Libapp_ProgressBar` (`50 %`) sous la périodicité.
* **`title`, `amount`, `subtitle` (string) :** Libellé, montant formaté et périodicité.
* **`detailsList` (string[]) :** Puces explicatives (pour `Type="details"`).
* **`progressValue` & `progressLabel` :** Pourcentage et label (pour `Type="progress"`).
* **`actionLabel` & `onAction` :** Libellé et callback du `Libapp_Button` (ex. `"Augmenter"`).

## Dimensions & Tokens appliqués
* **Largeur conteneur :** `358px` (`--amounttile-width`, fluide jusqu’à `390px` moins 16 px de marge de chaque côté)
* **Typographie :**
  * Titre & Montant : `Heading/H4` — `Montserrat SemiBold 14px`, `var(--amounttile-title-text)` (`#000000`)
  * Périodicité : `Caption/Regular` — `Source Sans Pro Regular 14px`, `var(--amounttile-subtitle-text)` (`#545454`)
  * Détails : `Caption/Regular` — `Source Sans Pro Regular 14px`, `var(--amounttile-detail-text)` (`#333333`)
* **Sous-instances :** `Libapp_ProgressBar` (`288px`), `Libapp_Button` (`secondary`), `Divider` (`var(--amounttile-divider-color)`).

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Aligner le libellé à gauche et le montant en `Montserrat SemiBold 14px` à droite sur la première ligne.
  * Utiliser `Libapp_Button` en variante `secondary` pour l'action d'ajustement (`Augmenter`).
* **À éviter :**
  * Ne pas mélanger liste textuelle et `Libapp_ProgressBar` dans la même tuile.


---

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


---

# Composant : Libapp_Button

## Rôle & Contexte d'usage
Bouton d'action principal de l'application mobile Société Générale (DS App) permettant de déclencher une action primaire, secondaire ou tertiaire.

* **Écrans types identifiés :**
  * **En bas de formulaire / tunnel :** Empilement vertical centré (boutons fixes 248 × 48) avec le bouton `Primary` rouge plein (`Continuer`, `Suivant`), suivi du `Secondary` contour gris foncé (`Retour`) et du `Tertiary` rouge sans fond avec icône (`Abandonner ma simulation`, `Terminer plus tard`).
  * **Dans les cartes et en-têtes :** Petite taille `sm` (`120x36`), en `tone="inverse"` blanc sur fond rouge (`J'en profite`) ou dans les modales.
* **Accessibilité (RGAA / WCAG) :** Zone tactile minimale de `24px` de hauteur (en particulier sur `Tertiary`), focus clavier visible (`3:1`), et icône obligatoire sur la variante `Tertiary` pour signifier l'interactivité sans fond ni bordure.

## Anatomie
1. **Conteneur pilule (`ButtonContainer`) :** Forme pilule intégrale (`border-radius: 9999px`) pour les variantes `Primary` et `Secondary`, ou zone cliquable transparente (`min-height: 24px`) pour `Tertiary`.
2. **Icône optionnelle (`IconLeft` / `IconRight`) :** Pictogramme `16px` à `20px` (obligatoire sur `Tertiary`, optionnel à gauche ou droite sur `Primary` et `Secondary`).
3. **Libellé (`Label`) :** Texte court en `Text/SemiBold 16px` (grandes tailles) ou `14px` (tailles compactes).

## Propriétés & Variantes officielles
* **`variant` :** trois types seulement.
  * `primary` *(défaut)* : bouton plein. `tone="default"` rouge marque, texte blanc ; `tone="inverse"` blanc, texte rouge (sur fond sombre ou rouge).
  * `secondary` : bouton à contour. `tone="default"` contour et texte gris foncé (`#545454`), contour de 2 px (`--button-border-width`) ; `tone="inverse"` contour et texte blancs.
  * `tertiary` : texte seul, sans fond ni contour, rouge (`default`) ou blanc (`inverse`), avec **pictogramme obligatoire** à gauche ou à droite (exigé par le typage).
* **`size` (primary / secondary) :** deux tailles seulement.
  * `lg` *(défaut)* : `48px` de haut, `248px` de large, fixe.
  * `sm` : `36px` de haut, `120px` de large.
* **`width` :** aucune option : largeur et hauteur fixes (248 × 48 ou 120 × 36), jamais modifiées par le texte. Libellé limité à **22 caractères** (grand) et **10 caractères** (petit), jamais coupé.
* **`iconPosition` :** `left` | `right`.
* **Jamais de bouton désactivé :** la prop `disabled` est ignorée, aucun token désactivé.

## Dimensions & Tokens appliqués
* **Rayon :** `--button-radius` (pilule).
* **Tailles :** `--button-lg-height` / `--button-lg-width` (248 × 48, fixe), `--button-sm-height` / `--button-sm-width` (36 × 120).
* **Marges intérieures :** `--button-lg-padding-x` et `--button-sm-padding-x`, 16 px dans les deux tailles.
* **Typographie :** `Text/SemiBold 16px`.
* **Focus :** anneau de 2 px à 2 px du bouton (`--focus-ring-width`, `--focus-ring-offset`), à 4 px du `tertiary` (`--offset-focus-text`). Rouge (`--color-border-brand-default`) sur fond clair ; **blanc** (`--color-border-inverse`) avec `tone="inverse"`, sur fond rouge ou sombre.
* **Couleurs :** `--button-primary-bg-default` / `--button-primary-text-default`, `--button-primary-inverse-bg` / `--button-primary-inverse-text`, `--button-secondary-border-default` / `--button-secondary-text-default`, `--button-secondary-inverse-border` / `--button-secondary-inverse-text`, `--button-tertiary-text-default`, `--button-tertiary-inverse-text`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Conserver obligatoirement une icône sur `variant="tertiary"` (règle d'accessibilité RGAA du DS App).
  * Garantir une hauteur minimale de `24px` sur toutes les zones cliquables.
  * Hiérarchiser les actions empilées : `Primary` en haut, `Secondary` au milieu, `Tertiary` en bas.
* **À éviter :**
  * Ne jamais afficher un bouton `Tertiary` sous forme de texte seul sans icône.
  * Ne pas juxtaposer deux boutons `Primary` rouges côte à côte.


---

# Composant : Libapp_ButtonAction

## Rôle & Contexte d'usage
Bouton compact blanc, avec pictogramme et libellé court, pour agir sur l'objet affiché juste au-dessus. Extrait de `Libapp_CB Detail` (« Changer ma carte », « Ajouter une option »).

## Anatomie
1. **Conteneur :** fond blanc, contour gris 1 px, arrondi `8px`, ombre `--buttonaction-shadow`, `36px` de haut au minimum.
2. **Pictogramme :** AppIcon officiel, `16px`, décoratif.
3. **Libellé :** `Source Sans Pro SemiBold 14/22px`. Il passe à la ligne si le texte est agrandi.

## Propriétés
`label` (string), `icon` (AppIcon 16 px), `onClick` et attributs de bouton.

## Tokens
`--buttonaction-bg`, `-text`, `-border`, `-border-width`, `-height`, `-padding-x`, `-gap`, `-radius`, `-icon-size`, `-font-size`, `-line-height`, `-shadow`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Les poser par deux, espacés de `8px` : ils se partagent la largeur à parts égales.
  * Côte à côte : c'est une exception validée, comme `Libapp_Quickaccess`. Ailleurs, les boutons s'empilent.
  * Commencer le libellé par un verbe.
* **À éviter :**
  * L'action principale d'un écran : utiliser `Libapp_Button`.
  * Plus de deux par rangée.
  * Un lien vers une autre page dans un texte : utiliser `Libapp_ButtonLink`.

## Accessibilité
Zone tactile de `36px`, focus commun `libapp-focus` (rouge, 2 px).

```tsx
<div className="flex gap-[var(--cbdetail-actions-gap)]">
  <LibappButtonAction label="Changer ma carte" icon={<AppIcon name="sync" size={16} />} onClick={change} />
  <LibappButtonAction label="Ajouter une option" icon={<AppIcon name="plus" size={16} />} onClick={add} />
</div>
```

---

# Composant : Libapp_ButtonIcon

## Rôle & Contexte d'usage
Bouton circulaire compact contenant uniquement une icône (`32px × 32px`), utilisé pour les actions rapides contextualisées (loupe de recherche dans `Libapp_Searchbar`, fermeture, ajout, action rapide sur carte).

## Anatomie
1. **Conteneur circulaire (`CircleButton`) :** `32px × 32px`, `border-radius: 9999px`, `padding: 8px`.
2. **`Icon` (INSTANCE, ex. `Search`) :** Pictogramme centré de `16px × 16px`.
3. **Anneau de focus (`FocusRing` — propriété `Show focus`) :** Contour externe visible pour la navigation clavier.

## Propriétés & Variantes officielles
* **`Style` :**
  * `Primary` *(défaut)* : Fond rouge marque `--buttonicon-primary-bg` (`#E9041E`), icône blanche (`#FFFFFF`).
  * `Secondary` : Fond neutre clair `--buttonicon-secondary-bg` (`#FBFBFB`), bordure `--buttonicon-secondary-border` (`#545454`), icône foncée (`#000000`).
  * `Tertiary` : Fond transparent/neutre sans bordure, icône `--buttonicon-tertiary-icon` (`#545454` ou `#E9041E`).
* **`disabled` (boolean) :** Fond `--buttonicon-bg-disabled` (`#747374`), icône blanche.
* **`Show focus` (boolean, défaut `false`) :** Affiche l'anneau de focus accessible.
* **`ariaLabel` (string — obligatoire) :** Nom accessible décrivant l'action du bouton.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `32px × 32px` (rayon `9999px`)
* **Padding interne :** `8px 8px 8px 8px`
* **Taille de l'icône imbriquée :** `16px × 16px`
* **Couleurs :**
  * `Primary` : `var(--buttonicon-primary-bg)` (`#E9041E`), icône `var(--buttonicon-primary-icon)` (`#FFFFFF`)
  * `Secondary` : `var(--buttonicon-secondary-bg)` (`#FBFBFB`), bordure `var(--buttonicon-secondary-border)` (`#545454`), icône `var(--buttonicon-secondary-icon)` (`#000000`)
  * `Disabled` : `var(--buttonicon-bg-disabled)` (`#747374`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fournir un `aria-label` explicite puisque le bouton ne contient pas de texte visible.
  * Conserver le padding de `8px` autour de l'icône `16px × 16px`.
* **À éviter :**
  * Ne pas insérer de texte à l'intérieur de `Libapp_ButtonIcon`.


---

# Composant : Libapp_ButtonLink

## Rôle & Contexte d'usage
Lien d'action textuel inline ou autonome permettant de naviguer vers une vue secondaire ou d'afficher un complément d'information (ex. *"Voir la simulation en détail"*).

## Anatomie
1. **`Link Button` (INSTANCE) :** Conteneur horizontal de `24px` de hauteur minimale (conformité zone tactile RGAA).
2. **`label` (TEXT) :** Texte toujours souligné et SemiBold en `Text/SemiBold 16px`.
3. **`icon` (INSTANCE — optionnelle, `24px × 24px`) :** Flèche ou pictogramme positionné à gauche (`Left`) ou à droite (`Right`) avec un espacement de `8px`.

## Propriétés & Variantes officielles
* **`Status Icon` :**
  * `Inactive` *(défaut)* : Texte seul (`80px × 24px` sur libellé standard).
  * `Left` : Icône `24px × 24px` à gauche du texte (`112px × 24px`, gap `8px`).
  * `Right` : Icône `24px × 24px` à droite du texte.
* **`Theme` :**
  * `Default` *(défaut)* : Texte et icône gris secondaire (`--buttonlink-default-text` / `--color-text-secondary`), conformément à la planche fournie.
  * `Dark` : Texte et icône blancs (`--buttonlink-dark-text` / `#FFFFFF`) sur fond sombre ou rouge marque.

## Dimensions & Tokens appliqués
* **Hauteur minimale :** `24px` (exigée par la règle RGAA de zone cliquable)
* **Largeurs de référence :** `80px` (`Status Icon: Inactive`), `112px` (`Status Icon: Left` / `Right`)
* **Espacement icône-texte :** `8px`
* **Icône :** `24px × 24px`
* **Typographie :** `Text/SemiBold 16px`
* **Focus :** anneau en pilule de 2 px, à 4 px du texte (`libapp-focus-text`), rouge en `Default`, blanc en `Dark`.
* **Couleurs :**
  * `Theme="Default"` : `var(--buttonlink-default-text)` (`--color-text-secondary`)
  * `Theme="Dark"` : `var(--buttonlink-dark-text)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Garantir une hauteur interactive de `24px` minimum même lorsque le lien est inséré dans un bloc de texte.
  * Utiliser `Theme="Dark"` uniquement sur un fond sombre ou rouge (`--color-bg-brand-default`).
* **À éviter :**
  * Ne pas utiliser `Libapp_ButtonLink` pour valider un formulaire principal (utiliser `Libapp_Button` `Primary`).


## Débordement du libellé
* Texte et icône restent sur **une seule ligne**, sans jamais être tronqués (pas de « … ») : 22 caractères maximum en grand, 10 en petit.

## Variante avec chevron à droite
ChevronButton n’est pas un composant du kit officiel. Utiliser le même ButtonLink, avec `statusIcon="Right"` et le chevron officiel à la place de l’icône droite. Le texte reste souligné, SemiBold, avec la même couleur que le chevron.

```tsx
<LibappButtonLink
  label="Informations légales"
  statusIcon="Right"
  icon={<AppIcon name="chevron-down" className="-rotate-90" />}
/>
```

La planche `Libapp_ButtonLink.pdf` montre trois présentations : texte seul, icône gauche, icône droite. Le soulignement est permanent, pas réservé au survol.


---

# Composant : Libapp_CB Detail

## Rôle & Contexte d'usage
Bloc visuel principal de l'écran `Cartes` affichant le visuel réaliste de la carte bancaire du client (`CB_base` : logo Société Générale, visuel carte, réseau `CB` / `VISA`, 4 derniers chiffres masqués `**** **** **** 6773`, nom du titulaire) accompagné de deux boutons d'action rapides en dessous (`Changer ma carte`, `Ajouter une option`).

## Anatomie
1. **`CB_base` / `CB` (INSTANCE, `286px × 176px`) :** Visuel de la carte bancaire aux coins arrondis (`12px`), affichant :
   * Logo Société Générale et réseau `CB` en haut.
   * Numéro masqué (`**** **** **** 6773`).
   * Nom du porteur (`Dominique FAVRE`) et logo `VISA`.
2. **Actions :** deux `Libapp_ButtonAction` de largeur égale, espacés de `8px`, à `16px` sous la carte.

## Propriétés & Variantes officielles
* **`Component` :** `Default`
* **`lastFourDigits` (string) :** 4 derniers chiffres de la carte (ex. `"6773"`).
* **`holderName` (string) :** Nom et prénom du porteur (ex. `"Dominique FAVRE"`).
* **`cardType` (`CardType`) :** l'une des sept illustrations officielles de [Cartes.md](./Cartes.md), sans reconstitution. Le numéro masqué et le titulaire restent sous l’image, sans recouvrir les marques.
* **`network` (`VISA` | `Mastercard`) :** compatibilité : sans `cardType`, sélectionne Visa ou Mastercard.
* **`onChangeCard` & `onAddOption` :** Callbacks des deux boutons inférieurs.

## Dimensions & Tokens appliqués
* **Dimensions globales (`Libapp_CB Detail`) :** largeur `308px`, hauteur adaptative avec les informations sous l’illustration.
* **Visuel carte (`CB_base`) :** `286px × 176px`
* **Actions :** `36px` de haut au minimum, voir [Libapp_ButtonAction.md](./Libapp_ButtonAction.md).
* **Typographie :** tous les textes à `14/22px` (Caption) : numéro et titulaire en Regular, actions en SemiBold.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Masquer systématiquement les 12 premiers chiffres de la carte (`**** **** **** XXXX`).
  * Conserver l'alignement centré de la carte (`286px`) au-dessus des deux actions.
* **À éviter :**
  * Ne jamais afficher le cryptogramme CVV directement sur ce visuel sans authentification forte.

## Accessibilité
Le lecteur d'écran lit « Carte se terminant par 6773 » au lieu des astérisques.




---

# Composant : Libapp_Carousseldot

## Rôle & Contexte d'usage
Indicateur de pagination interactive permettant de visualiser la position courante et de naviguer directement entre les éléments d'un carrousel horizontal (ex. cartes de comptes sur la Home Page `HP`, offres du moment, cartes bancaires ou diapositives d'onboarding).

* **Règle d'accessibilité fondamentale :** Ce composant **n'est pas** un simple indicateur décoratif. Chaque point doit être un véritable bouton interactif (`<button>`), focusable au clavier, doté d'un nom accessible explicite et d'une différenciation visuelle qui ne repose pas uniquement sur la couleur (variation de taille ou de forme entre l'état actif et inactif).
* **Alternative recommandée :** Au-delà de 10 éléments, remplacer les points par un compteur textuel (`"1 sur 12"`) et des flèches de navigation explicites.

## Anatomie
1. **Conteneur de pagination (`Container`) :** Liste sémantique (`<ul>` ou `role="tablist"`) avec label accessible (`aria-label="Pagination du carrousel"`), regroupant horizontalement les points.
2. **`Libapp_Dot` (INSTANCE × N, défaut `6` dans la spec Figma) :** Élément unitaire interactif composé :
   * **Zone tactile (`TouchTarget`) :** `32px × 32px` garantissant l'accessibilité mobile.
   * **Indicateur visuel (`DotVisual`) :** Pastille centrée dont l'état actif se distingue par sa couleur marque (`#E9041E`) **et** sa taille/forme.
   * **Label accessible (`aria-label` ou texte masqué `sr-only`) :** Ex. `"Aller à l'élément 2 sur 3"` ou `"Aller à la diapositive 2"`.

## Propriétés & Variantes officielles
* **`Component` (Variant) :**
  * `Default` : Configuration standard horizontale (de 2 à 10 points).
* **`totalItems` (number) :** Nombre total de diapositives/cartes dans le carrousel (de `2` à `10`).
* **`activeIndex` (number) :** Index (base `0`) de l'élément actuellement affiché dans le carrousel.
* **`onSelect` (callback `(index: number) => void`) :** Synchronise le changement de slide lors du clic ou de l'activation clavier (`Entrée` / `Espace`).
* **`itemLabelPrefix` (string, défaut `"Aller à l'élément"`) :** Préfixe utilisé pour générer le nom accessible de chaque point (`"Aller à l'élément X sur Y"`).

## Dimensions & Tokens appliqués
* **Largeur du conteneur :** `212px` pour 6 points, `356px` pour 10 : la rangée tient dans les marges d'un écran de `390px`. Sur un écran plus étroit, les zones tactiles se resserrent jusqu'à `24px` (`--carouseldot-touch-size-min`).
* **Hauteur du conteneur :** `33px`
* **Instance `Libapp_Dot` (×6) :** `32px × 32px` (zone tactile unitaire)
* **Espacement entre les points (`gap`) :** `4px` (calculé : `(212 - 6 × 32) / 5 = 4px`)
* **Couleurs & États :**
  * Actif (`aria-current="true"`) : `var(--carouseldot-bg-active)` (`#E9041E`) + agrandissement visuel
  * Inactif (`default`) : anneau `var(--carouseldot-border-inactive)`, sans fond
  * Focus clavier (`focus-visible`) : anneau commun `libapp-focus`

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser exclusivement de vrais éléments `<button>` à l'intérieur d'un conteneur explicite (`<ul aria-label="Pagination du carrousel">`).
  * Maintenir une synchronisation bidirectionnelle stricte entre l'index du slide affiché et `aria-current="true"` sur le dot actif.
  * Fournir un nom accessible clair sur chaque bouton (ex. `aria-label="Aller à l'élément 2 sur 3"`).
  * Différencier l'état actif et inactif par la **taille ou la forme** en plus de la couleur (ex. point actif plus large ou en pilule).
  * Si le carrousel défile automatiquement (WCAG), prévoir un bouton Play/Pause et stopper le défilement au survol ou au focus clavier.
* **À éviter :**
  * Ne jamais utiliser de simples `<div>` ou `<span>` non focusables.
  * Ne jamais utiliser `Libapp_Carousseldot` comme simple indicateur visuel sans interaction ni label accessible.
  * Ne jamais s'appuyer uniquement sur un changement de couleur pour indiquer le point actif.




---

# Composant : Libapp_Checkbox

## Rôle & Contexte d'usage
Case à cocher permettant à l'utilisateur de sélectionner une ou plusieurs options indépendantes ou d'attester d'une condition obligatoire dans un formulaire (ex. *"Je possède un justificatif de domicile à mes nom et prénom"* sur l'écran `Ouverture de compte`).

## Anatomie
1. **`Libapp_Check` (INSTANCE) :** Carré interactif de `24px × 24px` aux coins légèrement arrondis (`4px`), contenant une coche blanche sur fond **vert** lorsqu'il est coché.
2. **`Checkbox label` (TEXT) :** Libellé descriptif en `Text/Regular` (`Source Sans Pro Regular 16px`), couleur `--checkbox-label-text` (`#545454`).
3. **Message d'erreur (`Show Error Message` — conditionnel) :** Texte d'alerte en rouge danger (`--checkbox-error-text` / `#DC0117`).

## Propriétés & Variantes officielles
* **`checked` (boolean) :** État coché (`true`) ou non coché (`false`).
* **`disabled` (boolean) :** État désactivé (texte `--color-text-disabled`, opacité réduite).
* **`showErrorMessage` (boolean) :** Affiche l'état d'erreur (`#DC0117`) et le message explicatif sous la case.
* **`label` (string) :** Texte associé à la case à cocher.

## Dimensions & Tokens appliqués
* **Taille de `Libapp_Check` :** `24px × 24px` (`border-radius: 4px`)
* **Espacement case-libellé :** `8px` (`--checkbox-gap`)
* **Contour :** `2px` (`--checkbox-border-width`, `--checkbox-border-width-error`)
* **Typographie du libellé :** `Text/Regular` — `Source Sans Pro Regular 16/24`
* **Focus :** anneau rouge de 2 px, à 2 px de la case, comme les boutons (`libapp-focus-peer`).
* **Couleurs :**
  * Fond coché : `var(--checkbox-bg-checked)` (`#29873D`). Le rouge est réservé à l’erreur.
  * Fond coché en erreur : `var(--checkbox-bg-checked-error)` (`#DC0117`)
  * Bordure décochée : `var(--checkbox-border-default)` (`#545454`)
  * Bordure erreur : `var(--checkbox-border-error)` (`#DC0117`)
  * Texte libellé : `var(--checkbox-label-text)` (`#545454`)
  * Libellé en erreur : `var(--checkbox-error-text)` (`#DC0117`), avec le message sous la case : jamais la couleur seule.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Rendre l'ensemble de la zone (case `24px` + libellé) cliquable via `<label>` ou `aria-checked`.
  * Formuler le libellé de manière positive et explicite.
* **À éviter :**
  * Ne pas utiliser une checkbox pour un choix exclusif binaire (`Oui` / `Non`) : préférer des boutons radio ou cartes exclusives.


---

# Composant : Libapp_Header

## Rôle & Contexte d'usage
En-tête principal de l'application mobile Société Générale (DS App), placé tout en haut du viewport (`390px`) et intégrant nativement la barre de statut système (`iOS Status Bar - iPhone`).

* **Variante Home Page (`home-tabs`) :** Utilisée sur l'écran d'accueil principal (`HP`) pour exposer les accès transverses (`Contact`, `Notification`, `Logout`) et la navigation par rubriques via l'instance imbriquée `Libapp_Tabs` (`Comptes`, `Emprunter`, `Épargner`, `Assurer`).
* **Variante Sous-page Brand (`search-actions` / `logout-only`) :** Utilisée sur les pages internes à forte identité marque avec retour arrière (`Chevron`), titre centré et actions contextuelles à droite (`Search` + `Dots`, ou `Logout` seul).
* **Variante Illustration chevauchante (`overlap`) :** Utilisée sur les fiches produit/service ou pages de détail mettant en avant un visuel encadré (`Illustration`, ex. logo partenaire/service) qui déborde à cheval sur le bord inférieur du header.
* **Variante Standard / Tunnel (`surface` — issue des écrans types) :** Fond blanc (`--color-bg-surface`) utilisé dans les parcours multi-étapes (`Simulateur de financement`, `Ouverture de compte`) et écrans secondaires (`Compte bancaire`, `Profil`), souvent suivi d'un composant Stepper.

## Anatomie
Selon les 4 configurations officielles de la section *Anatomy* :

1. **Configuration 1 — Header avec Illustration chevauchante (`overlap`) :**
   * `iOS Status Bar - iPhone` (INSTANCE) : Heure (`09:41`), réseau, Wi-Fi, batterie en blanc.
   * `Chevron` (INSTANCE) : Bouton retour `<` à gauche.
   * `Titre page` (TEXT) : Titre centré en blanc (`Titre`).
   * `Mask group 19` (ELLIPSE) & `Illustration` (INSTANCE) : Visuel circulaire/carré encadré de blanc (`--header-brand-overlap-bg`) centré sur la bordure inférieure et débordant vers le contenu.
   * `Lottie` (INSTANCE) : Animation vectorielle associée à l'illustration.

2. **Configuration 2 — Header de détail avec recherche & menu (`search-actions`) :**
   * `iOS Status Bar - iPhone` (INSTANCE)
   * `Chevron` (INSTANCE) : Bouton retour `<` à gauche.
   * `Search` (INSTANCE) : Icône loupe à droite.
   * `Dots` (INSTANCE) : Icône menu contextuel trois points verticaux à l'extrême droite.
   * `Titre page` (TEXT) : Titre centré en blanc.

3. **Configuration 3 — Header simple avec déconnexion (`logout-only`) :**
   * `iOS Status Bar - iPhone` (INSTANCE)
   * `Logout` (INSTANCE) : Icône de déconnexion en haut à droite.
   * `Titre page` (TEXT) : Titre centré en blanc.

4. **Configuration 4 — Header Home Page avec navigation (`home-tabs`) :**
   * `iOS Status Bar - iPhone` (INSTANCE)
   * `Contact` (INSTANCE) : Icône relation client/messagerie à droite.
   * `Notification` (INSTANCE) : Icône cloche à droite.
   * `Logout` (INSTANCE) : Icône déconnexion à l'extrême droite.
   * `Libapp_Tabs` (INSTANCE) : Barre d'onglets horizontale ancrée en bas du header (`Comptes`, `Emprunter`, `Épargner`, `Assurer`) avec indicateur blanc sous l'onglet actif.

## Propriétés & Variantes officielles
* **`variant` :**
  * `home-tabs` : Barre d'actions (`Contact`, `Notification`, `Logout`) + `Libapp_Tabs` intégré en bas.
  * `search-actions` : Retour `Chevron` + `Titre page` + actions `Search` et `Dots`.
  * `logout-only` : `Titre page` centré + action `Logout` à droite (sans chevron retour).
  * `overlap` : Retour `Chevron` + `Titre page` + médaillon `Illustration` / `Lottie` centré à cheval sur le bord inférieur.
  * `surface` : fond blanc `--header-surface-bg`, titre et pictogrammes noirs, barre de statut foncée. Retour à gauche ; recherche et menu affichés seulement si `onSearch` ou `onMore` est fourni. Pour les parcours en plusieurs étapes.
* **`title` (string) :** Libellé de la page (ex. `"Titre"`, `"Compte bancaire"`). Non affiché sur `home-tabs`.
* **`tabs` & `activeTab` (pour `home-tabs`) :** Liste des onglets (`Comptes`, `Emprunter`, `Épargner`, `Assurer`) et onglet sélectionné.
* **`illustration` (ReactNode, pour `overlap`) :** Contenu visuel / animation Lottie du badge chevauchant.

## Dimensions & Tokens appliqués
* **Largeur :** `390px` (pleine largeur viewport).
* **Zones de pictogrammes :** chaque action occupe une zone de `24px × 24px` (`--header-icon-size`), espacée de `24px` de sa voisine (`--header-icon-gap`) et placée à `16px` du bord de l'écran (`--header-icon-edge`). La rangée conserve `44px` de haut.
* **Hauteur :**
  * Variantes standard (`search-actions`, `logout-only`, `overlap`) : `~96px` à `104px` (incluant `44px` de Status Bar iOS + `52px`–`60px` de barre de navigation) ``.
  * Variante `home-tabs` : `~136px` à `144px` (incluant la rangée `Libapp_Tabs` en bas) `[À confirmer]`.
  * Médaillon `Illustration` (`overlap`) : 56 × 56 px (`--header-overlap-size`), débordement de 28 px, fond `--header-brand-overlap-bg`, arrondi 12 px, ombre `--shadow-elevated`.
* **Couleurs :**
  * Fond Brand : `var(--header-brand-bg)` (`#E9041E`)
  * Texte & Titres : `var(--header-brand-text-default)` (`#FFFFFF`)
  * Icônes : `var(--header-brand-icon)` (`#FFFFFF`)
  * Indicateur d'onglet actif : `var(--header-brand-tab-indicator)` (`#FFFFFF`)
  * Fond médaillon : `var(--header-brand-overlap-bg)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Conserver systématiquement la zone supérieure dédiée à la `Status Bar` iOS (`09:41`, icônes blanches sur fond rouge).
  * Limiter les actions à droite à **3 icônes maximum** (`Contact`, `Notification`, `Logout`) sur la variante `home-tabs`, et **2 icônes maximum** (`Search`, `Dots`) sur la variante `search-actions`.
  * Respecter les zones de pictogrammes : `24px × 24px`, `24px` entre deux pictogrammes, `16px` du bord. Ne pas agrandir les zones ni resserrer l'espacement.
  * Prévoir une marge supérieure (`margin-top` ou `padding-top` d'environ `32px`–`36px`) sur le premier élément de la page lorsqu'on utilise la variante `overlap` afin que le médaillon ne masque pas de texte.
* **À éviter :**
  * Ne jamais combiner un `Chevron` retour avec la barre d'onglets `Libapp_Tabs` dans le même header.
  * Ne pas dépasser 4 onglets visibles sans défilement dans `Libapp_Tabs`.
  * Un titre de plus de deux lignes : il passe à la ligne sans être coupé, puis s'arrête à deux.


---

# Composant : Libapp_Input

## Rôle & Contexte d'usage
Champ de saisie universel de l'application Société Générale (DS App — `50 variants`), couvrant la saisie texte standard, les montants financiers (`Inputs price`, `Inputs transfert`), les quantités avec incrémentation (`Quantity`), la recherche (`Search`), les mots de passe (`Password`), les zones multi-lignes (`Textarea`) et les actions intégrées (`Inputs Action`).

## Anatomie
1. **`Atoms/Label` (INSTANCE, `69px × 24px`) :** Libellé supérieur en `Source Sans Pro Regular 16px` (`--input-label-font-weight` = `400`, `--input-label-font-size` = `16px`, couleur `--input-label-text`), accompagné optionnellement de `Etats/Information` (`24px × 24px`).
2. **Conteneur de saisie (`Frame 74`) :** Fond `--input-bg-default` (`#FBFBFB`), bordure `--input-border-default` (`#010035` ou `#545454`), coins arrondis (`4px`), contenant selon le style :
   * **`Préfixe` (optionnel) :** Texte ou icône avant la valeur.
   * **Champ de saisie (`Value` / `Placeholder`) :** `Source Sans Pro SemiBold 16px` (standard) ou `32px` (`Inputs transfert`).
   * **Sufffixe / Devise (`Atoms/Devise`, `Show €`) :** Symbole `€` (`Montserrat Regular 24px` ou `40px`) ou code devise (`SAR`).
   * **Contrôles intégrés :** Boutons `Navigations/Plus` & `Navigations/Moins` (`24px × 24px`), bouton d'action rouge (`Frame 6`, `#E9041E` avec `Services/Loupe_recherche`), ou icône visibilité `Fonctionnel/Oeil`.
3. **Zone inférieure (conditionnelle) :**
   * **`Helper` (`Source Sans Pro Regular 12px`) :** Texte d'aide sous le champ.
   * **Compteur (`1/100`) :** Pour la variante `Textarea`.
   * **`Molecules/Popover error` (`288px × 63px`) :** Encart d'erreur rouge (`#DC0117`) lorsque `States="Error"`.

## Propriétés & Variantes officielles
* **`Styles` :** `Field` *(défaut)* | `Search` | `Quantity` | `Password` | `Inputs transfert` | `Inputs price` | `Inputs Action`
* **`States` :** `Default` *(défaut)* | `Disabled` | `Filled` | `Focus` | `Hover` | `Error` | `Helper` | `ReadOnly` | `Valid` | `Textarea` | `Show`
* **`Devise` (boolean) :** Affiche le sélecteur/code devise (ex. `SAR`).
* **`Show Devise` / `Show €` (boolean) :** Affiche le symbole monétaire `€`.
* **`Préfixe` (boolean) :** Affiche un préfixe textuel devant le placeholder.

## Dimensions & Tokens appliqués
* **Largeurs de référence :** `288px` (`Field`, `Search`), `296px` (`Inputs price`, `Password`), `224px` (`Quantity`), `172px`–`180px` (`Inputs transfert`)
* **Hauteurs totales (avec label) :** `80px`–`88px` (standard), `112px`–`136px` (avec `Helper`), `144px`–`167px` (avec `Popover error`)
* **Couleurs :**
  * Fond : `var(--input-bg-default)` (`#FBFBFB`)
  * Bordure défaut / focus : `var(--input-border-default)` (`#010035`)
  * Texte saisi : `var(--input-text-filled)` (`#545454` ou `#000000`)
  * Placeholder : `var(--input-text-placeholder)` (`#999999`)
  * Disabled : `var(--input-text-disabled)` (`#DCDCDC`)
  * Erreur : `var(--input-border-error)` (`#DC0117`), contour de `2px` (`--input-border-width-error`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Styles="Inputs price"` pour la saisie de montants dans un formulaire (ex. montant d'acquisition `450 000 €`) et `Styles="Inputs transfert"` pour la saisie centrale d'un virement.
  * Afficher systématiquement un message explicite dans `Popover error` lorsque `States="Error"`.
* **À éviter :**
  * Ne jamais remplacer le label supérieur par un simple placeholder.


---

## Bouton d’action intégré
Pour Search et Inputs Action, le bouton Rechercher occupe toute la hauteur intérieure du champ et atteint le bord droit, sans espace supérieur ni à droite. Le focus du bouton reste visible.

---

# Composant : Libapp_MessageInfo

## Rôle
Encart d'information contextuelle. **Une seule version : Info.** Il n'existe ni succès, ni avertissement, ni danger, ni neutre, ni variante sans icône. Le titre, les liens et la fermeture sont facultatifs.

## Anatomie
* Icône info officielle (`AppIcon name="info"`, 24 px, `--messageinfo-icon`), alignée en haut à gauche.
* Titre facultatif Montserrat Bold 16/22 px (`--messageinfo-title-text`), dans la même colonne que le texte et les liens.
* Texte Source Sans Pro Regular 16/22 px, couleur `--messageinfo-text` (texte secondaire).
* Liens facultatifs `links` : libellé et callback `onClick`, affichés par ButtonLink en gris SemiBold souligné 14 pt (14 px dans l’aperçu mobile), interligne 22 px, dans une zone tactile d'au moins 24 px de haut, espacés de 12 px et inclus dans le fond bleu. Les trois liens du Menu tiennent chacun sur une ligne à 390 px. Sur écran plus étroit ou texte agrandi, les libellés peuvent se replier sans troncature.
* Croix officielle `AppIcon name="close" size={16}`, centrée dans une cible de fermeture facultative 24 × 24 px en haut à droite (`--messageinfo-close-icon`), affichée seulement si `onDismiss` est fourni ; nom accessible « Fermer l'information » (`dismissLabel`).

## Tokens
`--messageinfo-bg` (bleu très clair), `--messageinfo-border` (contour bleu 1 px), `--messageinfo-radius` (12 px), `--messageinfo-padding` (16 px), `--messageinfo-gap` (16 px entre icône et texte, et entre les contenus), `--messageinfo-font-size`, `--messageinfo-line-height`, `--messageinfo-title-weight`, `--messageinfo-body-weight`, `--messageinfo-title-text`, `--messageinfo-link-font-size`, `--messageinfo-link-line-height`, `--messageinfo-link-min-height` (24 px), `--messageinfo-link-gap` (12 px), `--messageinfo-close-artwork-size`.

## Usage
```tsx
<LibappMessageInfo message="Ce nom vous sera rappelé lors de la validation de vos prochaines opérations." />
<LibappMessageInfo message="…" onDismiss={() => setVisible(false)} />
<LibappMessageInfo
  title="Rubriques déplacées"
  message="Découvrez où elles se trouvent désormais"
  links={[{ label: "Retrouver Wero", onClick: openWero }]}
  onDismiss={() => setVisible(false)}
/>
```
Largeur adaptée à l'écran, posé dans le contenu avec 16 px de marge latérale. `role="note"`.

Le Menu réutilise ce composant pour « Rubriques déplacées », avec `onDismiss` et un nom de fermeture explicite. Le titre, le texte et les trois liens sont portés par MessageInfo à l’intérieur du même fond et contour bleus ; ne pas signaler ce composant comme manquant.

## À éviter
* Réintroduire des statuts colorés ou placer les liens hors de l’encart.
* Utiliser MessageInfo pour une erreur de champ (voir bulles d'erreur) ou une confirmation (voir Toaster).

La fermeture est dans la première rangée uniquement ; elle ne réduit pas la largeur du texte ni des liens situés dessous.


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




---

# Composant : Libapp_OptionCard

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Carte horizontale pleine largeur (`390px × 112px`) présentant une option ou fonctionnalité de carte bancaire (ex. *Options Crédit*, *Options e-Carte Bleue*, *Paiement sans contact*), son état de souscription (*Non souscrit* / *Actif*), un visuel illustratif à gauche et une action ou flèche à droite.

## Anatomie
1. **Conteneur :** largeur `390px`, hauteur `112px` au minimum, fond blanc.
2. **Photo (`imageSrc`) :** à gauche, `128px` de large, sur toute la hauteur de la carte et recadrée au centre. Décorative, donc ignorée par le lecteur d'écran. Ce n'est jamais un pictogramme ; sans photo, un fond gris neutre la remplace.
3. **Titre (`title`) :** `Montserrat SemiBold 14/22px`, deux lignes au maximum.
4. **Information (`showInfo`, optionnelle) :** « i » de `16px` dans une zone tactile de `24px`.
5. **Statut (`status`) :** `Source Sans Pro 14/22px`, gris pour « Non souscrit », vert pour « Actif ».
6. **Action :** « Non souscrit » affiche `Libapp_ButtonLink` « Découvrir » avec chevron à droite ; « Actif » affiche un chevron.

## Propriétés
* **`title` (string)**, **`status` (`Non souscrit` | `Actif`)**, **`imageSrc` (string, optionnel)**.
* **`showInfo` (boolean)** et **`onInfoClick`** ; **`onAction`** : action de « Découvrir » ou du chevron.

## Tokens
`--optioncard-*` pour les dimensions, `--color-bg-muted` pour le fond sans photo, `--buttonlink-*` pour « Découvrir ».

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Choisir une photo sans texte, d'au moins `256 × 224px`.
  * Garder un titre court : au-delà de deux lignes, il est coupé.
* **À éviter :**
  * Remplacer la photo par un pictogramme.
  * Mettre « Découvrir » en rouge ou refaire le lien à la main.

## Accessibilité
Le lecteur d'écran lit « Découvrir » suivi du titre de l'option : plusieurs cartes se suivent sans lien ambigu.




---

# Composant : Libapp_ProgressBar

> **Statut : Actuel — en production**, confirmé par le designer. Aucune mention « À vérifier » n'est nécessaire.


## Rôle & Contexte d'usage
Indicateur linéaire de progression permettant de communiquer visuellement à l'utilisateur l'avancement ou le temps d'attente estimé avant l'exécution d'une tâche, la finalisation d'un traitement (génération de document, téléchargement d'avis de faisabilité, synchronisation) ou le chargement d'un écran.

* **Contextes d'utilisation :** Écrans de chargement intermédiaires, traitement asynchrone d'opérations ou suivi de complétion d'un dossier.
* **Différence avec un Stepper :** `Libapp_ProgressBar` exprime un pourcentage continu ou par paliers de `10%` à `100%` accompagné d'un libellé explicatif (`Label`), tandis que le Stepper segmente les étapes nommées d'un tunnel de souscription.

## Anatomie
Selon la planche officielle *Anatomy* :
1. **`%` (TEXT) :** Valeur numérique du pourcentage centrée au-dessus de la barre (ex. `"50 %"`), style `Heading/H3` (`Montserrat Bold 14px`), couleur `--progressbar-percentage-text`.
2. **`progressbar` (INSTANCE) :** Piste horizontale de `288px × 4px` découpée en **10 segments** de `29px × 4px` (`10%` à `100%`) remplis progressivement de gauche à droite en vert succès (`--progressbar-fill-bg`) sur une piste neutre (`--progressbar-track-bg`).
3. **`Titre` (TEXT) :** Libellé descriptif centré sous la barre (ex. `"Label"`), style `Caption/Regular` (`Source Sans Pro Regular 14px`), couleur `--progressbar-label-text`.

## Propriétés & Variantes officielles
* **`Devices` (Variant) :**
  * `Mobile` *(défaut)* : Largeur fixe de `288px`, hauteur `56px` au minimum, plus si le libellé prend plusieurs lignes.
* **`value` (number, `0` à `100`) :** Pourcentage d'avancement affiché en tête (`50 %`) et pilotant le remplissage de l'instance `progressbar` (par paliers de `10%` dans la spec Figma : `10%`, `20%`, ..., `100%`).
* **`label` (string, défaut `"Label"`) :** Texte explicatif affiché sous la barre (`Titre`).
* **`showPercentage` (boolean, défaut `true`) :** Affiche ou masque l'indicateur chiffré `%` au-dessus de la barre.

## Dimensions & Tokens appliqués
* **Dimensions globales (`Devices: Mobile`) :**
  * **Largeur totale :** `288px`
  * **Hauteur :** `56px` au minimum (`--progressbar-height`)
  * **Espacement minimal :** `4px` entre pourcentage, barre et libellé (`--progressbar-gap`)
* **Sous-éléments :**
  * **`progressbar` (INSTANCE) :** `288px × 4px` (composée de 10 segments unitaires `10%` à `100%` de `29px × 4px` chacun)
  * **Typographie `%` :** `Heading/H3` — `Montserrat Bold 14px`, couleur `var(--progressbar-percentage-text)` (`#000000`)
  * **Typographie `Titre` :** `Caption/Regular` — `Source Sans Pro Regular 14px`, couleur `var(--progressbar-label-text)` (`#000000`)
* **Couleurs :**
  * Texte `%` : `var(--progressbar-percentage-text)` (`var(--color-text-primary)` / `#000000`)
  * Texte `Titre` : `var(--progressbar-label-text)` (`var(--color-text-primary)` / `#000000`)
  * Barre remplie (progression) : `var(--progressbar-fill-bg)` (`var(--color-bg-status-success)` / `#29873D`)
  * Piste vide (arrière-plan) : `var(--progressbar-track-bg)` (`var(--color-border-disabled)` / `#F4F5F6` ou `#E0E0E0` `[À confirmer]`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours accompagner la barre d'un libellé clair (`Titre`) précisant l'action en cours (ex. *"Chargement de vos documents..."*).
  * Renseigner les attributs ARIA natifs (`role="progressbar"`, `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={100}`, `aria-label`) pour la restitution par les lecteurs d'écran.
  * Conserver la largeur standard de `288px` centrée dans le viewport mobile `390px`.
* **Texte agrandi :** le libellé passe à la ligne et la hauteur suit. Il n'est jamais coupé. La barre rétrécit si son conteneur fait moins de `288px`.
* **À éviter :**
  * Ne jamais afficher une barre de progression figée indéfiniment sans retour d'état ou message explicatif.
  * Ne pas utiliser `Libapp_ProgressBar` pour afficher une jauge financière de solde ou de plafond de carte (utiliser le composant Jauge dédié).
  * Ne pas remplacer la police `Montserrat Bold 14px` du pourcentage par un style léger : la hiérarchie visuelle repose sur le contraste entre `Montserrat Bold` (`%`) et `Source Sans Pro Regular` (`Titre`).




---

# Composant : Libapp_ProgressStep


Le compteur à droite utilise le numéro courant en Bold et « /total » en Regular (ex. **1**/3).

## Rôle & Contexte d'usage
Indicateur d'avancement multi-étapes (Stepper) affiché immédiatement sous `Libapp_Header` dans les parcours tunnels (ex. `1 Projet` ou `6 Charges` dans le *Simulateur de financement*, `3 Profil` dans *Ouverture de compte*).

## Anatomie
1. **`progress_bar` (INSTANCE × 3, × 4 ou × 5) :** Rangée horizontale de segments de `8px` de hauteur séparés par un espacement de `8px` (chaque barre étant divisée en sous-paliers de progression).
2. **`Title step_base` (INSTANCE — optionnel via `Show Title step`) :** Libellé de l'étape courante sous la barre (ex. `"Étape X"`, `"1 Projet"`), style `Text/Semibold 16px`.

## Propriétés & Variantes officielles
* **`Number step` :** `03` (3 segments), `04` (4 segments), `05` (5 segments).
* **`Show Title step` (boolean, défaut `true`) :** Affiche ou masque `Title step_base` sous les barres.
* **`currentStep` (number) & `stepProgress` (number, `0`–`100`) :** Étape active et pourcentage de complétion de l'étape en cours.
* **`stepTitle` (string) :** Titre affiché sous la barre (ex. `"1 Projet"`).

## Dimensions & Tokens appliqués
* **Hauteur totale :** `84px` (cercle 56 + espacement 8 + libellé 20)
* **Padding :** `16px 18px 18px 18px` (espacement de `8px` entre la barre et le titre)
* **Hauteur des segments `progress_bar` :** `8px` (ex. `3x progress_bar` = `172px × 8px`)
* **Typographie `Title step_base` :** `Text/Semibold 16px`
* **Couleurs :**
  * Segment complété / actif : `var(--progressstep-fill-active)` (`#9F2D62`, prune)
  * Segment à venir : `var(--progressstep-track-default)` (`#F1F1FA` / `#E0E0E0`)
  * Titre étape : `var(--progressstep-title-text)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Placer `Libapp_ProgressStep` directement sous le header blanc des tunnels de souscription ou de simulation.
  * Indiquer le numéro et le nom court de l'étape (`"3 Profil"`).
  * Barre seule (`showTitleStep={false}`) : le composant annonce « Étape n sur total » au lecteur d'écran, et de nouveau à chaque changement d'étape. Ne pas l'ajouter à la main.
* **À éviter :**
  * Ne pas dépasser 5 segments visibles dans `Libapp_ProgressStep`.


---

# Composant : Libapp_Quickaccess

## Rôle & Contexte d'usage
Bouton d'accès rapide circulaire surmontant un libellé court, affiché en rangée horizontale sur la Home Page (`Mes raccourcis` : `RIB`, `Relevés`, `Budget`, `Bourse`, `Carbo`, `Banxup`) et sur l'écran `Compte bancaire`. Les actions `WERO` (`Demander`, `QR code`, `Envoyer`) ne sont pas des quickaccess : ce sont des `Libapp_ButtonIcon` en variante avec libellé, posés dans le `Libapp_Widget`.

## Anatomie
1. **Pastille circulaire (`CircleButton`) :** Conteneur rond (`56px × 56px`) abritant l'icône (`QR_Code_Scan` / pictogramme métier).
2. **`Title` (TEXT) :** Libellé centré sous le cercle (`Envoyer`, `RIB`, `Budget`), espacé de `8px`.

## Propriétés & Variantes officielles
* **Style :** un seul, `Secondary`, sans prop. Fond teinté `#F1F1FA` (`--quickaccess-bg-default` → `Color/background/brand/light`) avec l'ombre relevée `--quickaccess-shadow`, icône noire/rouge.
* **Taille :** une seule. Cercle `56px`, pictogramme `32px × 32px`, texte `Text/SemiBold 16px`.

## Dimensions & Tokens appliqués
* **Largeur du composant :** `56px` au minimum, plus large si le libellé le demande
* **Hauteur totale :** `84px` (cercle 56 + espacement 8 + libellé 20)
* **Espacement cercle-texte :** `8px`
* **Icône :** `32px × 32px`
* **Typographie :** `Text/SemiBold 16px`, interligne 20
* **Couleurs :**
  * Fond pastille : `var(--quickaccess-bg-default)` (`#F1F1FA` / `Color/background/brand/light`)
  * Icône : `var(--quickaccess-icon-default)` (`#000000` ou `#E9041E`)
  * Texte : `var(--quickaccess-text-default)` (`#000000`)
* **Ombre de la pastille :** `var(--quickaccess-shadow)` → `var(--shadow-elevated)` (X 0, Y 2, Blur 4, Spread 0, noir 12 %)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser un libellé d'un seul mot court (`RIB`, `Relevés`, `Budget`, `Envoyer`) tenant sur une ligne.
  * Aligner 3 à 4 `Libapp_Quickaccess` sur une même ligne.
  * Raccourcis de la Home : pastille sur fond `#F1F1FA` (`--quickaccess-bg-default`).
* **À éviter :**
  * Ne jamais mettre de libellé sur deux lignes sous l'icône.


---


# Composant : Libapp_ReviveHome

## Rôle & contexte
Notification d’alerting uniquement. Un seul modèle, conforme à la capture du 16 décembre 2026. Elle partage le carrousel horizontal de l’accueil avec les bannières `LibappRevive` : 5 tuiles maximum, balayage, fermeture individuelle, aucune pastille.

## Anatomie
- Première ligne : date grise à gauche, croix à droite (`LibappButtonIcon` `Tertiary`, 32 × 32).
- Contenu : pictogramme officiel `AppIcon` de 32 px dans un carré de 48 px sur fond `--revivehome-visual-bg` ; à droite, ligne de compte grise puis titre Montserrat Bold 14/22.
- Carte blanche, radius 8 px, ombre Elevated, sans contour. Largeur 316 px, hauteur 136 px **au minimum** : elle grandit avec un titre long ou un texte agrandi, sans rien couper. Dans le carrousel, toutes les tuiles prennent la hauteur de la plus grande. Padding gauche 16 px, droit 24 px, écart 16 px.

## API
`title`, `info`, `date` et `onDismiss` sont obligatoires. `icon` personnalise le pictogramme officiel (portefeuille par défaut). `dismissLabel` nomme la fermeture. `onClick` rend le contenu activable au clavier, indépendamment de la croix. `className`, ref et attributs HTML sont transmis.
Aucune prop `version`, `visual` ou `description` : pas de variante éditoriale, compacte, sans date, avec tag ou sans croix.

## Assemblage
Le carrousel reste 16 px sous le header et réserve des gouttières pour ne pas couper les ombres. Notifications et bannières mesurent 316 px. Il disparaît lorsque toutes ses tuiles sont fermées.
Refonte de la famille Revive en cours. Le statut **Prochain** est conservé pour le modèle unique dans `component-status.ts` ; ses usages en maquette sont signalés par `StatusFrame`.

```tsx
<LibappReviveHome date="3 décembre 2026" info="Compte N°0385 76543 7632"
  title="Vous avez reçu un virement instantané" onDismiss={dismissAlert} />
```



---

# Composant : Libapp_ReviveHomeOffers

**Statut : Prochain — refonte de la famille Revive en cours.** Le dessin peut encore changer. Conserver ce statut au catalogue et dans les maquettes.

## Rôle
Mène aux offres : « Les offres du moment ». Deux versions dans le code, trois dessins dans la librairie Figma, un usage par version.

## Variantes
| `variant` | Librairie Figma | Usage | Dessin |
|---|---|---|---|
| `banner` (défaut) | 390, Default | Version par défaut, bandeau gris bord à bord | Fond `--reviveoffers-bg`, sans arrondi ni ombre, toute la largeur de l'écran, 76 px de haut minimum, texte à 16 px du bord gauche et bouton à 16 px du bord droit |
| `banner` sous 340 px | 320, Default | Petit écran, automatique | Même bandeau, bouton sous le texte ; le sous-titre reste affiché |
| `offer` | Offer | Version compacte, quand il faut gagner de la hauteur ; pas bord à bord, mais dans les marges de 16 px pour garder de l'espace autour | Carte blanche, arrondi 8 px, ombre `--shadow-elevated`, 56 px de haut minimum, cadeau 24 px, titre avec mots en rouge, chevron 16 px |

## Props
- `title` : 28 caractères max. `highlight` : mots du titre en rouge (`offer`).
- `subtitle` : 30 caractères max. `ctaLabel` : 12 caractères max. `onDismiss` : croix facultative (`banner`).
- `onAction` : appui sur le bouton (`banner`) ou sur toute la carte (`offer`).

## Tokens
Montserrat Bold 14/22, Source Sans Pro Regular 14/22. Bouton : `LibappButton` `primary` `sm` (120 × 36). Croix : `LibappButtonIcon` `Tertiary`. Pictogrammes officiels `gift` 24, `chevron-right` 16 et `close` 16.

## À faire
- Placer `banner` hors des conteneurs à marges, entre le carrousel et les comptes.
- Choisir `offer` quand la hauteur manque (56 px au lieu de 76) et la placer dans les marges, comme une tuile.

## À éviter
- Arrondir le bandeau ou lui donner une ombre.
- Ajouter une croix ou un bouton dans `offer` : toute la carte est cliquable.
- Empiler deux bannières promotionnelles.

```tsx
<LibappReviveHomeOffers onAction={openOffers} onDismiss={close} />
<LibappReviveHomeOffers variant="offer" onAction={openOffers} />
```




---

# Composant : Libapp_Searchbar

## Rôle & Contexte d'usage
Champ de saisie en forme de pilule (`9999px`) dédié à la recherche instantanée ou filtrée dans l'application mobile Société Générale (DS App).

* **Contextes d'intégration observés :**
  1. **Intégré dans un Header Brand rouge (`--header-brand-bg`) :** Placé à droite du bouton retour `<` dans la barre d'en-tête (ex. recherche d'une opération bancaire : *"Rechercher une opération"*). Le fond blanc du champ contraste directement sur le rouge marque sans nécessiter de bordure noire épaisse.
  2. **Intégré sur fond clair / blanc (`surface`) :** Utilisé en haut d'une page de recherche globale ou d'un annuaire (ex. *"Rechercher un bénéficiaire"*), accompagné d'une bordure contour (`--searchbar-border-default` / `--searchbar-border-active`) et éventuellement d'un libellé supérieur (`Title_base`).
* **Comportement dynamique :** Dès qu'au moins un caractère est saisi, un bouton circulaire d'effacement (`X`) apparaît à gauche du bouton principal loupe (`Libapp_ButtonIcon`) et le curseur rouge marque (`Vector 2109`) indique la position d'édition.

## Anatomie
Selon les 4 structures officielles de la section *Anatomy* :

1. **`Title_base` (INSTANCE — optionnel) :** Libellé supérieur du champ (avec astérisque obligatoire `*` ou icône d'aide `i` si utilisé comme champ de formulaire) et sous-titre descriptif optionnel. Absent lorsque la searchbar est embarquée dans un header.
2. **Conteneur pilule (`InputContainer`) :** Zone de saisie arrondie (`9999px`) contenant :
   * **`Text` (TEXT) :** Placeholder gris (`#747374`) ou valeur saisie en noir (`#000000`).
   * **`Vector 2109 (Stroke)` (VECTOR) :** Curseur vertical rouge marque (`#E9041E`) visible à l'état focus/saisie.
   * **Bouton d'effacement (`ClearButton` — conditionnel) :** Petit bouton circulaire avec icône `X` apparaissant uniquement lorsque le champ contient du texte.
   * **`Libapp_ButtonIcon` (INSTANCE) :** Bouton d'action circulaire rouge (`#E9041E`) avec icône loupe blanche (`#FFFFFF`) ancré à l'extrémité droite à l'intérieur de la pilule.
3. **`Popover error` (INSTANCE — conditionnel) :** Message d'alerte affiché sous le champ lorsque l'état est `error`.

## Propriétés & Variantes officielles
* **`state` (État visuel) :**
  * `default` : Champ au repos avec `Placeholder` et bouton loupe rouge actif.
  * `typing` / `focus` : Bordure noire marquée (`#000000`), curseur rouge visible (`Vector 2109`), apparition du bouton `Clear` (`X`) dès saisie.
  * `disabled` : Fond grisé (`#F4F5F6`), texte estompé et `Libapp_ButtonIcon` désactivé.
  * `error` : Bordure rouge danger (`#DC0117`) et affichage de l'instance `Popover error` sous le champ.
* **`context` (`header` | `standalone`, défaut `standalone`) :**
  * `header` : Sans `Title_base`, fond blanc pur sur en-tête rouge `--header-brand-bg`, sans bordure externe.
  * `standalone` : Sur fond blanc/gris clair avec bordure contour et `Title_base` optionnel.
* **`value` & `placeholder` (string) :** Texte saisi et texte indicatif (ex. `"Rechercher une opération"`).

## Dimensions & Tokens appliqués
* **Largeur :** Fluide (`100%` du conteneur parent, ex. `~326px` à côté d'un chevron `<` dans un viewport `390px`, ou `358px` en pleine largeur avec marges `16px`) `[À confirmer]`.
* **Hauteur du champ pilule :** `48px` (`--searchbar-height`).
* **Rayon de bordure (`border-radius`) :** pilule (`--searchbar-radius`).
* **Boutons loupe et effacement :** `32 × 32px` (`--searchbar-action-size`), avec `8px` entre eux (`--searchbar-action-gap`) et `8px` de retrait à droite (`--searchbar-action-inset`) ; le centrage vertical laisse également `8px` au-dessus et au-dessous.
* **Effacement :** cercle gris clair sans contour (`--searchbar-clear-bg`), croix foncée de `16 × 16px` (`--searchbar-clear-icon`, `--searchbar-clear-icon-size`), visible uniquement avec une saisie.
* **Couleurs :**
  * Fond actif : `var(--searchbar-bg-default)` (`#FFFFFF`)
  * Bordure repos / focus / erreur : `var(--searchbar-border-default)` (`#545454`) / `var(--searchbar-border-active)` (`#000000`) / `var(--searchbar-border-error)` (`#DC0117`)
  * Texte & Placeholder : `var(--searchbar-text-default)` (`#000000`) / `var(--searchbar-text-placeholder)` (`#747374`)
  * Curseur : `var(--searchbar-caret-color)` (`#E9041E`)
  * Bouton loupe (`Libapp_ButtonIcon`) : `var(--searchbar-action-bg-default)` (`#E9041E`) + icône `var(--searchbar-action-icon)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Afficher systématiquement le bouton circulaire `X` (`Clear`) dès que l'utilisateur a saisi au moins un caractère afin de faciliter la réinitialisation sur mobile.
  * Conserver le bouton circulaire rouge `Libapp_ButtonIcon` à l'intérieur de l'extrémité droite de la pilule.
  * Utiliser un placeholder explicite commençant par un verbe d'action (*"Rechercher une opération"*, *"Rechercher un bénéficiaire"*).
* **À éviter :**
  * Ne jamais afficher `Title_base` lorsque `Libapp_Searchbar` est intégré dans `Libapp_Header`.
  * Ne pas utiliser de coins carrés ou faiblement arrondis : le composant est strictement en forme de pilule (`9999px`).
  * Ne pas masquer le bouton loupe pendant la saisie (il reste à droite du bouton `X`).


---

# Composant : Libapp_Secretcode

## Rôle & Contexte d'usage
Indicateur visuel de saisie du code secret à 6 chiffres (authentification forte, validation d'opération sensible, Pass Sécurité) couplé à une touche d'effacement arrière (`Delete`).

## Anatomie
1. **`InputSecretcode` (INSTANCE × 6, `32px × 32px` chacun) :** 6 pastilles circulaires espacées de `8px` :
   * État vide (`Par défaut`) : Cercle contour noir (`1px`), fond transparent.
   * État saisi (`Rempli`) : Disque plein noir (`#000000`) contenant un astérisque blanc `*`.
2. **`Delete` (INSTANCE, `32px × 32px`) :** Bouton d'effacement placé à `16px` à droite du 6e cercle, permettant de supprimer le dernier chiffre saisi.

## Propriétés & Variantes officielles
* **`Stat` (État global) :**
  * `Par défaut` : Aucun chiffre saisi (6 cercles vides).
  * `Rempli` : Un ou plusieurs chiffres saisis (pastilles noires avec `*`).
* **`length` (number, défaut `6`) :** Nombre de caractères du code secret (`6` dans DS App).
* **`filledCount` (number, `0` à `6`) :** Nombre de chiffres actuellement saisis.
* **`onDelete` (callback) :** Déclenché lors du clic sur l'icône `Delete`.

## Dimensions & Tokens appliqués
* **Dimensions globales :** `358px × 32px`
* **Instance `InputSecretcode` (×6) :** `32px × 32px`
* **Instance `Delete` (×1) :** `32px × 32px`
* **Espacements :** `8px` entre chaque cercle `InputSecretcode`, `16px` avant le bouton `Delete`
* **Couleurs :**
  * Pastille remplie : `var(--secretcode-dot-filled-bg)` (`#000000`), astérisque `var(--secretcode-dot-filled-text)` (`#FFFFFF`)
  * Pastille vide : bordure `var(--secretcode-dot-empty-border)` (`#000000`)
  * Icône effacement : `var(--secretcode-delete-icon)` (`#000000`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Masquer systématiquement les chiffres saisis par le symbole `*` sur fond plein noir.
  * Annoncer aux lecteurs d'écran la progression de saisie (ex. `"3 chiffres saisis sur 6"`).
* **À éviter :**
  * Ne jamais afficher les chiffres en clair dans `Libapp_Secretcode`.


---

# Composant : Libapp_Tabbar

## Rôle & Contexte d'usage
Barre de navigation principale ancrée en bas de l'écran (`bottom: 0`) permettant l'accès direct aux 5 rubriques racines de l'application mobile Société Générale (DS App).

* **Écrans avec Tabbar :** Écrans principaux et parcours intégrés (`Accueil`, `Virements`, `Cartes`, `SoBot` ou `Contact`, `Menu` ou `Autres`), notamment la Home Page (`HP`), le détail de compte (`Compte bancaire`), les sous-menus (`Menu`, `Profil`) et les écrans du `Simulateur de financement`.
* **Écrans sans Tabbar :** Parcours d'onboarding plein écran (`Ouverture de compte`) et vues pré-connexion ou modales (`Jauge` / `Informations légales`).
* **Adaptation contextuelle :** Selon le périmètre fonctionnel (Espace Client courant vs Simulateur / Parcours prospect), les deux derniers items peuvent passer de `SoBot` / `Menu` à `Contact` / `Autres`.

## Anatomie
1. **Conteneur global (`Bar`)** : Bandeau horizontal pleine largeur (`390px`), fond blanc (`--tabbar-bg-default`), bordure supérieure fine (`--tabbar-border-top`) et ombre portée supérieure légère.
2. **Item de navigation (`TabItem` × 5)** : Zone interactive répartie équitablement en 5 colonnes (`flex: 1`), composée :
   * **Conteneur d'icône (`IconWrapper`)** : Zone centrée de `24x24px` pouvant accueillir un badge de notification en haut à droite.
   * **Libellé (`Label`)** : Texte court sur une seule ligne (`10px`–`11px`), centré sous l'icône, sans troncature.
3. **Zone de sécurité iOS (`HomeIndicator` / Safe Area)** : Espace inférieur réservé aux indicateurs système mobiles (`padding-bottom` géré par `env(safe-area-inset-bottom)` ou hauteur globale incluant la safe area).

## Propriétés & Variantes officielles
* **`variant` (Configuration des items) :**
  * `authenticated` (défaut) : `Accueil`, `Virements`, `Cartes`, `SoBot`, `Menu`
  * `simulator` : `Accueil`, `Virements`, `Cartes`, `Contact`, `Autres`
* **`activeTab` (État sélectionné) :** Identifiant de l'onglet actif (`accueil` | `virements` | `cartes` | `sobot` | `menu` | `contact` | `autres`). Un seul onglet est actif à la fois.
* **`badge` (Optionnel par item) :** Booléen (`dot`) ou compteur numérique affiché sur l'icône d'un onglet (ex. notification `SoBot` ou `Menu`). Le lecteur d'écran ajoute « nouveauté » au nom de l'onglet.

## Dimensions & Tokens appliqués
* **Largeur :** `390px` (100% du viewport mobile).
* **Hauteur :** `56px` (zone utile) + `28px` à `34px` de Safe Area iOS (`~84px` total `[À confirmer selon export Figma précis]`).
* **Grille interne :** 5 colonnes égales (`grid-cols-5`), espacement vertical icône-libellé de `4px`.
* **Taille d'icône :** `24px × 24px` (épaisseur de trait `1.5px` à `2px`, style outline/filled actif).
* **Typographie du libellé :** Caption 14/22 (`--tabbar-label-*`), Regular inactif, SemiBold actif.
* **Couleurs :**
  * Fond : `var(--tabbar-bg-default)` (`#FFFFFF`)
  * Bordure haute : `var(--tabbar-border-top)` (`#F4F5F6`)
  * État inactif : `var(--tabbar-item-icon-default)` & `var(--tabbar-item-text-default)` (`#747374`)
  * État actif : `var(--tabbar-item-icon-active)` & `var(--tabbar-item-text-active)` (`#E9041E`)
  * Pastille badge : `var(--tabbar-badge-bg)` (`#E9041E`) (point simple, jamais de chiffre)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fixer le composant en bas du viewport (`position: fixed` ou `sticky` dans le shell mobile `390px`) et réserver un `padding-bottom` suffisant sur le conteneur défilant de la page pour éviter de masquer le dernier élément.
  * Utiliser des libellés d'un seul mot court (`Accueil`, `Virements`, `Cartes`, `SoBot`, `Menu`).
  * Appliquer la couleur rouge marque (`#E9041E`) simultanément sur l'icône et le texte de l'onglet actif.
* **À éviter :**
  * Ne jamais afficher plus ou moins de 5 onglets dans `Libapp_Tabbar`.
  * Ne jamais afficher `Libapp_Tabbar` dans un tunnel d'acquisition bloquant (`Ouverture de compte`) ou par-dessus une modale plein écran.
  * Ne pas tronquer les libellés avec des points de suspension (`...`).


---

# Composant : Libapp_Tabs

## Rôle & Contexte d'usage
Barre de navigation secondaire par onglets horizontaux permettant de basculer entre plusieurs vues ou rubriques au sein d'un même contexte.

* **Variante `HomePage` (`color="white"`) :** Intégrée directement dans la partie basse de `Libapp_Header` (variante `home-tabs`) sur fond rouge marque (`#E9041E`). Permet de naviguer entre les 4 univers principaux de l'application (`Comptes`, `Emprunter`, `Épargner`, `Assurer`).
* **Variante `Détails de compte` (`color="black"`) :** Utilisée sur fond clair (`--color-bg-surface` ou `--color-bg-default`) dans l'écran de détail d'un compte (`Compte bancaire`) pour basculer entre 2 vues (`Solde indicatif` et `Solde à venir`).

## Anatomie
Le composant est constitué d'un conteneur horizontal regroupant des instances imbriquées du sous-composant `Tab_base` :
1. **`Tab_base` (INSTANCE) × 4 ou × 2 :**
   * **`Title` (TEXT) :** Libellé de l'onglet (`Text/Semibold 16px`), centré horizontalement et verticalement.
   * **Indicateur actif (`Underline`) :** Trait horizontal inférieur présent uniquement sur l'onglet sélectionné (blanc sur `color="white"`, rouge marque `#E9041E` sur `color="black"`).

## Propriétés & Variantes officielles
* **`Type` (Variant) :**
  * `HomePage` *(défaut)* : Affiche **4 instances** de `Tab_base` (`Comptes`, `Emprunter`, `Épargner`, `Assurer`).
  * `Détails de compte` : Affiche **2 instances** de `Tab_base` (`Solde indicatif`, `Solde à venir`).
* **`color` (Variant) :**
  * `white` : Texte blanc (`--tabs-white-text-default`) et soulignement blanc (`--tabs-white-indicator-active`), conçu pour un fond sombre ou rouge marque (`Libapp_Header`).
  * `black` : Texte noir (`--tabs-black-text-default`) et soulignement rouge marque (`--tabs-black-indicator-active`), conçu pour un fond blanc ou gris clair.

## Dimensions & Tokens appliqués
* **Variante `Type: HomePage`, `color: white` :**
  * **Largeur conteneur :** `390px`
  * **Hauteur conteneur :** `40px`
  * **Padding :** `0px 18px 0px 18px`
  * **Instance `Tab_base` (×4) :** `77px × 40px`
  * **Typographie `Title` :** `Text/Semibold 16px`
* **Variante `Type: Détails de compte`, `color: black` :**
  * **Largeur conteneur :** `375px` (adaptable `100%` dans le conteneur `390px`)
  * **Hauteur conteneur :** `42px`
  * **Padding :** `0px 16px 0px 16px`
  * **Instance `Tab_base` (×2) :** `172px × 42px`
  * **Typographie `Title` :** `Text/Semibold 16px`
* **Couleurs :**
  * `color="white"` : Texte `var(--tabs-white-text-default)` (`#FFFFFF`), Indicateur `var(--tabs-white-indicator-active)` (`#FFFFFF`)
  * `color="black"` : Texte `var(--tabs-black-text-default)` (`#000000`), Indicateur `var(--tabs-black-indicator-active)` (`#E9041E`)
* **Indicateur actif :** trait de 2 px, sans arrondi, dans la largeur de chaque rubrique. La variante `neutral` n'existe plus.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Associer `Type="HomePage"` avec `color="white"` lorsqu'il est imbriqué dans `Libapp_Header` sur fond rouge.
  * Associer `Type="Détails de compte"` avec `color="black"` sur fond blanc (`--color-bg-surface`) ou gris clair (`--color-bg-default`).
  * Conserver des libellés courts tenant sur une seule ligne sans retour à la ligne (`77px` de large par onglet en mode 4 onglets).
* **À éviter :**
  * Ne jamais utiliser `color="white"` sur un fond blanc ou clair.
  * Ne pas ajouter plus de 4 onglets dans ce composant (au-delà, privilégier un carrousel de chips/filtres défilant).
  * Ne pas imbriquer `Libapp_Tabs` dans `Libapp_Tabbar`.


---

# Composant : Libapp_Tile

## Rôle & Contexte d'usage
Tuile de liste polyvalente de l'application mobile (`358px` de large), utilisée pour afficher :
1. Une **opération bancaire** (`CompteDetail` / `Autres_depenses`) sans pictogramme ni emplacement réservé à gauche, avec libellé, sous-texte/date et montant aligné à droite (`- 46,65 €`).
2. Un **bénéficiaire ou contact** (`Tile Avatar`) avec avatar circulaire à initiales (`64px × 64px`, ex. `"AZ"`), titre, sous-titre et chevron droit (`16px × 16px`).
3. Une **entrée d'assistance / SoBot** (`SoBot`) avec le pictogramme officiel `AppIcon name="chat"` dans un visuel carré (`48px × 48px`), titre (`"Besoin d'aide ?"`), sous-titre (`"Posez-moi une question"`) et chevron droit (`16px × 16px`).

## Anatomie
1. **Conteneur tuile (`TileContainer`, `358px` de large) :** Fond blanc (`#FFFFFF`), coins arrondis (`8px`, `--tile-radius`), `padding: 16px`.
2. **Slot gauche (`LeadingSlot`) :**
   * `CompteDetail` / `CompteDetail À venir` : aucun pictogramme ni espace réservé.
   * `Avatar` (pour `Type: Tile Avatar`) : `64px × 64px`
   * `Visual tile` (pour `Type: SoBot`) : `48px × 48px`
3. **Slot central (`TextStack`) :**
   * `Title` / `Label` : `Heading/H3 14px` ou `Heading/H4 14px` (`Montserrat Bold/SemiBold 14px`).
   * `Subtitle` / `N°*****` : `Caption/Regular 14px` (`Source Sans Pro Regular 14px`).
4. **Slot droit (`TrailingSlot`) :**
   * `Amount` (`Heading/H4 14px`) pour les opérations financières.
   * `Chevron_right` (`16px × 16px`) pour les tuiles navigables (`Tile Avatar`, `SoBot`).

## Propriétés & Variantes officielles
* **`Type` :**
  * `CompteDetail` / `CompteDetail À venir` (`358px × 76px`) : Opération bancaire avec montant à droite (opération à venir : bordure pointillée, fond blanc, sans ombre ni opacité réduite, pour garder un contraste d'au moins 4,5:1).
  * `Tile Avatar` (`358px × 96px`) : Tuile contact/bénéficiaire avec avatar `64px × 64px` et chevron.
  * `SoBot` (`358px × 80px`) : Tuile d'aide conversationnelle avec le pictogramme officiel `chat` dans un visuel `48px × 48px` et chevron. Aucun dessin générique de remplacement.
* **`title`, `subtitle` (string) :** Textes principaux et secondaires.
* **`amount` (string, optionnel) :** Montant formaté (pour `CompteDetail`).
* **`avatarInitials` (string, optionnel) :** Initiales affichées dans l'avatar circulaire (pour `Tile Avatar`).

## Dimensions & Tokens appliqués
* **Largeur :** `358px` (viewport `390px` avec marges latérales de `16px`)
* **Hauteurs officielles :** `76px` (`CompteDetail`), `80px` (`SoBot`), `96px` (`Tile Avatar`)
* **Padding interne :** `16px 16px 16px 16px`
* **Espacement visuel-texte :** `16px` (`--tile-gap`)
* **Textes :** titre Montserrat Bold 14/22, SemiBold pour les opérations (`CompteDetail`, `CompteDetail À venir`) ; sous-titre noir (`--tile-subtitle-text`)
* **Avatar :** fond gris foncé `--tile-avatar-bg` (`#333333`), initiales Montserrat Bold 24/32
* **Tailles visuels :** `48px × 48px` (SoBot), `64px × 64px` (Avatar), `16px × 16px` (`Chevron_right`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Type="CompteDetail À venir"` (contour pointillé) pour distinguer visuellement les opérations à venir / en cours de traitement des opérations comptabilisées.
* **À éviter :**
  * Ne pas combiner un montant chiffré et un chevron sur la même ligne si cela réduit la lisibilité du libellé de l'opération.


---

# Composant : Libapp_Title

## Rôle & Contexte d'usage
Titre de section standardisé de l'application mobile Société Générale (DS App), utilisé pour structurer les rubriques d'une page (ex. *"Mes comptes courants"*, *"Mon épargne"*, *"Mes raccourcis"*, *"Votre projet immobilier"*), avec un menu contextuel optionnel (`Dots`) sur la variante `H2`.

## Anatomie
1. **`Title` (TEXT) :** Libellé en `Montserrat Bold` (`20px` pour `H1`, `16px` pour `H2`), couleur `--title-text-default` (`#000000`).
2. **`Dots` (INSTANCE, `16px × 16px` — présent sur `Size: H2`) :** Icône trois points verticaux alignée à droite pour ouvrir les options de la section.

## Propriétés & Variantes officielles
* **`Size` :**
  * `H1` : `Heading/H1` (`Montserrat Bold 20px`), dimensions de référence `138px × 28px` (sans `Dots`).
  * `H2` : `Heading/H2` (`Montserrat Bold 16px`), dimensions de référence `273px × 24px` (inclut `1× Dots` `16px × 16px` à droite).
* **`Show détail` (boolean) :** Contrôle l'affichage de détails ou actions complémentaires.
* **`title` (string) :** Texte du titre de section.
* **`onDotsClick` (callback, optionnel) :** Action au clic sur l'icône `Dots`.

## Dimensions & Tokens appliqués
* **Variante `H1` :** Hauteur `28px`, typographie `Heading/H1` (`Montserrat Bold 20px`), couleur `var(--title-text-default)` (`#000000`).
* **Variante `H2` :** Hauteur `24px`, typographie `Heading/H2` (`Montserrat Bold 16px`), couleur `var(--title-text-default)` (`#000000`), icône `Dots` `16px × 16px`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Utiliser `Size="H1"` pour les titres principaux d'écran ou de bloc majeur, et `Size="H2"` pour les en-têtes de sections de listes (`Mes comptes courants`, `Mon épargne`).
* **À éviter :**
  * Ne jamais remplacer la police `Montserrat Bold` par `Source Sans Pro` sur `Libapp_Title`.


---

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




---

# Composant : Tag (WIP_Tag)

## Rôle & Contexte d'usage
Étiquette compacte permettant de catégoriser un élément ou d'afficher un statut dans l'app native.

## Anatomie
1. **Conteneur pilule (`TagContainer`) :** Fond plein, sans contour ni ombre.
2. **`Text tag` (TEXT) :** Libellé en `Source Sans Pro` 14/22.

## Propriétés & Variantes officielles
* **`variant` :**
  * `neutral` *(défaut)* : fond gris très clair, texte gris foncé, Regular. Ex. « Débit différé ».
  * `highlight` : fond prune, texte blanc, Regular. Ex. « Découvrir ».
* **`label` (string) :** Libellé affiché.

## Dimensions & Tokens appliqués
* **Typographie :** `Source Sans Pro` 14 px / 22 px — `var(--tag-font-size)` / `var(--tag-line-height)`
* **Rayon de bordure :** `var(--tag-radius)` (4 px)
* **Interne :** `var(--tag-padding-y)` × `var(--tag-padding-x)` (2 px × 8 px)
* **Couleurs :**
  * `highlight` : `var(--tag-highlight-bg)` (`#9F2D62`) / `var(--tag-highlight-text)` (`#FFFFFF`)
  * `neutral` : `var(--tag-neutral-bg)` (`#F4F5F6`) / `var(--tag-neutral-text)` (`#545454`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Conserver des libellés courts (1 à 2 mots).
  * Réserver `highlight` à une action de découverte et `neutral` à un statut.
* **À éviter :**
  * Ne pas utiliser `Tag` comme bouton d'action principal (utiliser `Libapp_Button`).
  * Ne pas ajouter de contour, de croix de fermeture ni de couleur rouge, grise foncée ou claire : ces versions n'existent pas. Le tag noir des bannières Revive appartient à `LibappRevive`.

---

# Composant : Tooltips (App tour)

**Statut : Prochain — bientôt développé.** Cette classification concerne la bulle `Tooltips` et sa version avec voile `TooltipsSpotlight`.

## Rôle & Contexte d'usage
Bulle d'aide contextuelle ou d'étape de visite guidée (*App tour*) pointant vers un élément précis de l'interface grâce à une flèche directionnelle (`Arrow`), affichant un compteur d'étapes (ex. `"1/2"`, composant `Tag` `neutral`), un titre, un texte explicatif facultatif et un bouton d'action (`Libapp_Button` ex. `"Suivant"`).

## Anatomie
1. **`Arrow` :** pointe triangulaire sur le bord indiqué par `position` (`Top` | `Bottom` | `Left` | `Right`). `arrowOffset` règle sa position en pourcentage le long du bord (0–100, défaut 50). Le placement protège les coins arrondis ; sa demi-largeur et sa hauteur utilisent `--tooltip-arrow-size`.
2. **Rangée du haut :** titre à gauche (Montserrat SemiBold 16/22 px, 2 lignes max, `--tooltip-title-text`) et croix de 16 px à droite, à 16 px du bord, dans une zone tactile de 24 × 24 px (« Fermer l'aide »).
3. **Texte d'accompagnement :** Source Sans Pro Regular 16/22 px, 2 lignes max, `--tooltip-body-text`, 8 px sous le titre.
4. **Rangée du bas (16 px sous le texte) :** compteur d'étapes à gauche, avec le composant `Tag` `neutral` (ex. « 1/3 »), annoncé « Étape 1 sur 3 », et bouton `LibappButton` primary `sm` 120 × 36 à droite : « Suivant », puis « Terminer » à la dernière étape.

## Propriétés
* `title` (2 lignes max), `description` (facultative, 2 lignes max), `step` (défaut 1), `totalSteps` (compteur masqué sans valeur), `ctaLabel` (défaut « Suivant », ou « Terminer » quand `step` atteint `totalSteps`), `position`, `arrowOffset`, `onNext`, `onClose` (affiche la croix).

## Dimensions & Tokens
* Largeur `--tooltip-width` (265 px), coins `--tooltip-radius` (12 px), marges `--tooltip-padding` (16 px), ombre `--tooltip-shadow` (= `--shadow-elevated`) autour de la bulle et de sa pointe (`filter: drop-shadow`), sans contour.
* Fond bulle et flèche : `--tooltip-bg-default` (= `--color-bg-surface`, blanc, comme Modal et Drawer).
* Typographie : `--tooltip-title-font-size` / `--tooltip-title-line-height`, `--tooltip-body-font-size` / `--tooltip-body-line-height`.
* Espacements : `--tooltip-text-gap` (8 px), `--tooltip-footer-gap` (16 px), `--tooltip-close-size` (24 px), `--tooltip-close-icon-size` (16 px).

## Usage
```tsx
<Tooltips title="Le titre peut passer sur deux lignes" description="Un texte d'accompagnement qui peut passer sur deux lignes" step={1} totalSteps={3} position="Top" onNext={next} onClose={close} />
```

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le titre et le texte d'accompagnement à **2 lignes maximum** chacun pour respecter la hauteur de `180px`.
  * Toujours permettre de quitter le tour guidé via la croix (16 px, zone tactile de 24 px) en haut à droite.
* **À éviter :**
  * Ne pas afficher plusieurs tooltips simultanément sur le même écran.

## Visite guidée avec voile (`TooltipsSpotlight`)
La flèche s’aligne automatiquement vers le centre de la cible après ajustement de la bulle aux limites du cadre. Pour plusieurs cibles, elle pointe vers le centre de leur ensemble. Un `arrowOffset` explicite permet un placement manuel. Sur Compte bancaire, `position="Top"` place la bulle sous « Prélèv. » avec la flèche décalée vers la droite, conformément à la capture. Ne pas déplacer la bulle avec une surcharge de page pour corriger la flèche.

`TooltipsSpotlight` compose la bulle avec un voile `--tooltip-overlay-bg` (#010035 à 60 %) et une découpe arrondie autour de `targetRef`. La cible reste visible et cliquable ; les autres interactions pointeur sont bloquées. `dismissOnBackdrop` (défaut `false`) ferme au clic sur le voile sans déclencher une action sous-jacente. `viewportBounded` (défaut `false`) limite le cadre à sa partie visible après défilement ; à utiliser pour les parcours sur des pages longues. Sans description, aucun paragraphe ni espace associé n’est rendu. Le contour utilise `--tooltip-spotlight-border` et les barres système sont les composants `LibappStatusBar` / `LibappHomeIndicator` en variante claire, au-dessus du voile.

```tsx
<TooltipsSpotlight
  open={open}
  targetRef={targetRef}
  containerRef={mobileFrameRef}
  title="RIB sur votre accueil"
  description="Retrouvez votre RIB directement depuis vos raccourcis."
  step={1}
  totalSteps={2}
  position="Bottom"
  onNext={next}
  onClose={close}
/>
```

`containerRef` limite le voile au cadre mobile ; sans cette référence, il couvre le viewport. La découpe suit les redimensionnements et le défilement. La bulle est nommée par son titre, Échap ferme le tour, Tab parcourt uniquement la cible et les actions de la bulle, puis le focus revient au déclencheur. Ne pas placer une seconde couche interactive au-dessus de la découpe.

### Plusieurs rubriques dans une même étape
`additionalTargetRefs` accepte une liste facultative de références supplémentaires distinctes, sans superposition des zones découpées. Chaque cible conserve sa propre découpe et son contour ; la bulle se positionne par rapport aux limites de leur ensemble. La navigation Tab inclut toutes les cibles, puis les actions de la bulle. Stabiliser la liste de références pour éviter de réinitialiser le focus lors des rendus.

`spotlightMode="grouped"` réunit les cibles dans une seule grande découpe arrondie, espace entre les éléments compris, avec un contour unique. Contact utilise ce mode pour réunir contestation et résiliation. Le défaut `separate` conserve une découpe par cible. N’utiliser le mode groupé que si aucun élément interactif non concerné ne se trouve entre les cibles.

```tsx
<TooltipsSpotlight open={open} targetRef={complaintRef} additionalTargetRefs={extraTargets} spotlightMode="grouped" containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez dans contact vos rubriques" position="Bottom" ctaLabel="Fermer" onNext={close} onClose={close} />
```

Ne pas découper tout un groupe si seules certaines entrées sont concernées. Sans `additionalTargetRefs`, le comportement à une seule cible est inchangé.

## Composants à vérifier

Input, OptionCard et AmountTile ne sont peut-être pas présents dans le Storybook officiel (liste : `src/lib/unverified-components.ts`). Tout usage doit être signalé « À vérifier » (`ToVerify` dans les maquettes, tag dans `/composants`) et mentionné dans la réponse. ProgressBar est confirmé comme actuel en production et ne porte plus cette mention.

## Statuts des composants : Actuel, À vérifier, Prochain

Source unique : `src/lib/component-status.ts`. **Actuel** = présent et développé, notamment ProgressBar confirmé en production. **À vérifier** = présence dans le Storybook non confirmée (Input, OptionCard, AmountTile). **Prochain** = bientôt développé (modèle unique ReviveHome d’alerting, Tooltips, TooltipsSpotlight et Secretcode). Le catalogue `/composants` propose les onglets Tous · Actuels · À vérifier · Prochains. Dans les maquettes, encadrer un usage À vérifier ou Prochain avec `StatusFrame` (`Gaps.tsx`) et le signaler dans la réponse.

## Tokens sémantiques : espacements, tailles, textes et mouvement

Trois niveaux : primitives (`--primitive-dimension-16`), sémantique (`--spacing-16`), composants (`--tile-padding`). Un composant pointe vers la sémantique, jamais directement vers une primitive quand la valeur existe dans l'échelle.

| Groupe | Tokens | Usage |
|---|---|---|
| Espacement | `--spacing-2`, `-4`, `-8`, `-12`, `-16`, `-24`, `-32` | Paddings et gaps |
| Arrondi | `--radius-4`, `-8`, `-12`, `-16`, `-pill` | Champs, tuiles, cartes, fenêtres, boutons |
| Trait | `--border-width-1`, `-1-5`, `-2`, `-3` | Contour, champ actif, focus, rubrique active |
| Pictogramme | `--size-icon-16`, `-24`, `-32`, `-48`, `-64` | Les 5 tailles officielles |
| Élément interactif | `--size-control-24`, `-32`, `-36`, `-48`, `-56` | Zone tactile minimale (24), croix, boutons, champs |
| Mise en page | `--layout-screen-width`, `--layout-margin`, `--layout-content-width`, `--layout-bubble-width`, `--layout-banner-width` | 390, 16, 358, 265 et 316 px |
| Texte | `--font-size-11` à `-32`, `--line-height-12` à `-40`, `--font-weight-regular`, `-semibold`, `-bold` | Police, interligne et graisse, si aucun style de texte ne convient |
| Hauteur minimale | `--min-height-44`, `-48`, `-54`, `-56`, `-76`, `-80`, `-96`, `-136` | Rangées, tuiles, bannières : la hauteur grandit avec le texte |
| Petits éléments | `--size-visual-*`, `--size-badge-*`, `--size-bar-*`, `--size-pointer-*` | Visuels, pastilles, barres, flèches de bulle |
| Décalage | `--offset-focus`, `--offset-focus-text`, `--offset-overlap`, `--offset-above-tabbar` | Positions, jamais des espacements |
| Mouvement | `--motion-duration-fast`, `-standard`, `-slow`, `--motion-easing-standard` | 150, 250 et 900 ms |
| Fonds, filets, voiles | `--color-bg-subtle`, `-muted`, `-dark`, `-highlight`, `--color-border-divider`, `--color-overlay-default`, `-tour` | Pistes, tags, séparateurs, fenêtres |

Seules les dimensions propres à un seul dessin restent reliées à une primitive : carte bancaire, jauge, éléments du téléphone, interrupteurs système.

Pour une maquette, utiliser ces tokens entre les composants. Ne pas utiliser de valeur intermédiaire (6, 10, 14 ou 20 px) : prendre le token le plus proche. Les croix de fermeture de Drawer, Modal, AppTour et Revive utilisent `AppIcon name="close" size={16}`.

## Règles DCX en vigueur (mises à jour designers)

* **Fond de page :** `#FBFBFB` (`--color-bg-default` → `--primitive-color-grey-50`), jamais le gris `#F4F5F6` des maquettes.
* **Accueil :** cartes et notifications à `16px` sous le header, sans chevauchement.
* **Notifications de l'accueil :** modèle unique d’alerting `Libapp_ReviveHome`, partagé avec les bannières `LibappRevive` dans le carrousel (316 px de large, 136 px de haut au minimum, 5 tuiles maximum), sans pastilles, fermeture individuelle ; retrait lorsque toutes les tuiles sont fermées.
* **Bannières Revive (`Libapp_ReviveHomeOffers`) :** fond `#F1F1FA` (`--reviveoffers-bg`), sans filet ni coins arrondis, de bord à bord sur l'accueil (`banner`) ; la variante `offer` est une carte blanche dans les marges.
* **Ombre des tuiles et bannières :** les tuiles, cartes, bannières Revive et pastilles quick access portent l'ombre DCX `Elevated/Default` (`--shadow-elevated` = `0 2px 4px rgba(0,0,0,0.12)`). Exception officielle : `LibappTile` `CompteDetail À venir` utilise un contour pointillé, sans ombre ni opacité réduite.
* **Raccourcis de l'accueil :** zone complète blanche de bord à bord (`--color-bg-surface`), reste de la page sur `--color-bg-default`. `Libapp_Quickaccess` conserve sa pastille `#F1F1FA` et son ombre relevée. Pictogrammes : `file-rib`, `file-euro`, `donut-chart`, `coins-trend`, `carbo-tree` pour l’arbre Carbo, `users` pour Banxup ; voir `Libapp_Quickaccess.md`.
* **Listes groupées (menu, services) :** `Libapp_GroupTile`, jamais des `Libapp_Tile` empilées.
* **Sections de l'accueil (comptes courants, épargne, crédit, services, cashback, paiement mobile) :** `Libapp_Widget` (fiche `Libapp_Widget.md`). Les comptes courants affichent la ligne du compte puis les cartes rattachées dans la même carte. Débit différé : montant à droite ; débit immédiat : tag « Débit immédiat » et chevron à droite à la place du montant (`cards[].variant="immediate"`).
* **Boutons et libellés d'action :** texte en SemiBold (600), jamais en Bold.
* **Libellés de champ (`Libapp_Input`, `Libapp_Searchbar`) :** Regular (400) en `16px` (`--input-label-font-weight`, `--input-label-font-size`), jamais en SemiBold.
* **Icônes :** utiliser les 70 pictogrammes officiels via `AppIcon` dès qu'un équivalent existe ; inventaire, tailles, accessibilité et exceptions dans `Icones_App.md`, galerie `/icones`.
* **Illustrations de cartes :** utiliser l’image officielle correspondant à `cardType` dans le widget et le détail, jamais un dégradé de remplacement ; sept modèles et correspondances dans [Cartes.md](./Cartes.md).
* **Toggle / Switch :** contrôle système iOS ou Android, exception au kit Libapp ; adaptation web et usage natif documentés dans [Controles_Systeme.md](./Controles_Systeme.md).

## Règles générales app mobile & accessibilité RAAM 1.1

> **Règles transverses : voir le skill de workspace `ctx-app-mobile`.** Contexte produit, iOS / 390 px / français, grille, ton, typographie native, accessibilité (RAAM 1.1 / WCAG 2.2 AA), pas de bouton désactivé, bouton de validation au-dessus du clavier, toasters et états vide / chargement / erreur y sont définis et ne sont pas recopiés ici. Cette section ne garde que leur application propre aux composants du kit.

* **Cible tactile :** 24 × 24 px minimum partout (pictogrammes du header, croix de fermeture, info-bulles, liens) ; aucune autre taille minimale n'est exigée.
* **Boutons :** `LibappButton` garde ses tailles fixes 248 × 48 ou 120 × 36 (22 et 10 caractères maximum, jamais tronqué) ; dans le kit, cette taille fixe prime sur la pleine largeur. La prop `disabled` est ignorée. Voir `Libapp_Button.md`.
* **Boutons côte à côte :** interdits, sauf deux exceptions validées : les deux `LibappButtonAction` sous une carte bancaire (`LibappCBDetail`) et la rangée de `LibappQuickaccess`. La barre d'action fixe garde l'exception du skill.
* **Interligne des textes de 14 px :** toujours 22 px (`--line-height-22`), comme les styles de la librairie Figma officielle (Heading/H3, H4 et Caption).
* **Erreurs de champ :** bulle partagée `libapp-field-error` (tokens `--field-error-*`), reliée au champ. Voir « Messages d’erreur des champs ».
* **Toaster :** `LibappToaster`, statuts info, succès et erreur, placé au-dessus de la tab bar (`bottom: 92px`). Voir `Libapp_Toaster.md`.
* **Icônes :** `AppIcon` pour les pictogrammes filaires, `TabbarIcon` pour la paire filaire / pleine de la tab bar. Voir `Icones_App.md`.
* **Barres système :** `LibappStatusBar` et `LibappHomeIndicator` matérialisent les zones de sécurité iOS dans les aperçus.

## Messages d’erreur des champs
Tous les champs de saisie (tous les styles de Libapp_Input), Libapp_Searchbar et Libapp_Checkbox utilisent une bulle rose clair sans contour ni ombre, avec une pointe vers le champ. Utiliser le style partagé `libapp-field-error` et les tokens `--field-error-*`. Le contour rouge du champ est conservé ; les messages restent annoncés et associés au champ.

## Info-bulles des champs
Utiliser `infoText` sur LibappInput et LibappSearchbar (hors header) pour ajouter une aide contextuelle près du libellé. Icône info officielle grise de 16 × 16 px centrée dans une zone cliquable de 24 × 24 px, ouverture au toucher ou au clavier, fermeture par Échap ou hors de la bulle, texte relié au champ et focus visible. Ne pas remplacer les erreurs par cette aide.

Searchbar existe en deux versions : champ blanc sans contour sur header rouge, champ blanc avec contour gris sur fond blanc. Le titre est facultatif hors header et toujours absent du header. La pilule mesure 48 px de haut ; loupe et croix font 32 × 32 px, avec 8 px entre elles et 8 px de retrait intérieur. La croix foncée repose sur un cercle gris clair sans contour. Le catalogue présente ces deux versions côte à côte, vides et saisies. La règle du bouton pleine hauteur concerne uniquement les styles Search / Inputs Action de LibappInput.

- Pictogrammes : 5 tailles seulement (16, 24, 32, 48, 64 px), marges intérieures 1 / 1,5 / 2 / 3 / 4 px, traits 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px, dessin centré qui remplit la zone utile sur un axe. Voir `Icones_App.md`.
- Code secret : grandes étoiles pleines dans des ronds de 32 px, remplissage animé, effacement chiffre par chiffre jamais désactivé, « Valider » toujours actif avec erreur rouge (saisie incomplète ou code incorrect). Voir `Libapp_Secretcode.md`.
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.

- **Barres système** : header = `LibappStatusBar` (54 px) en haut ; tab bar, drawers et barres d’action bas = `LibappHomeIndicator` (34 px). Toujours présentes, car la ligne de flottaison en dépend.

- **Accès rapides** : rond 56 × 56, picto 32 px, libellé Source Sans Pro SemiBold 16 px, une seule taille.

- **Pictogrammes** : noirs (`--color-icon-primary`) par défaut, jamais rouges. Exceptions : logos de marque (Carbo, Banxup…) en couleurs, icônes de statut (succès, alerte, erreur), accents des icônes sélectionnées de la tab bar.

### Bannières Revive et « Les offres du moment »
- `LibappRevive` : bannière publicitaire ciblée, 3 variantes A/B/C, 136 px de haut au minimum dans tous les usages, largeur 316 px à l'accueil et pleine largeur sur Connexion et Carte bancaire (fiche `Libapp_Revive.md`).
- Carrousel d'accueil : notifications + Revive, 5 tuiles maximum.
- `LibappReviveHomeOffers` (« Les offres du moment ») : `banner`, 76 px minimum, bord à bord sur #F1F1FA, **sans ombre ni pictogramme**, bouton rouge, croix facultative (`onDismiss`), bouton sous le texte sous 340 px ; `offer`, version compacte quand la hauteur manque : carte blanche dans les marges, 56 px minimum, avec cadeau et chevron, arrondi 8 px et ombre. Refonte de la famille Revive en cours.
- Carousseldot : actif = disque rouge plein cerclé de rouge, inactifs = anneaux gris ; posé sur fond blanc, un point par élément.
- `LibappReviveCategory` est retiré du kit.

### Paiement mobile — référence du 16 décembre 2026
Wero : carte blanche ombrée sans contour extérieur, carré jaune 48 px et chevron gris. Trois colonnes d’actions : cercles blancs Demander et QR code, cercle rouge Envoyer ; cercles 56 px, pictogrammes 32 px, libellés SemiBold 16 px à 8 px. QR : `qr-code-scan`. Logo officiel et flèches simples fournis : `wero`, `arrow-down` (Demander) et `arrow-up` (Envoyer). Les flèches sont disponibles dans la zone 32 px. Voir `Libapp_Widget.md`.

## Catalogue : composants superposés
Dans `/composants`, Toaster, Modal, AppTour et Drawer sont affichés ouverts dans un cadre mobile (jamais par-dessus toute la page), avec un bouton « Rejouer » sous le cadre pour rejouer leur apparition. Tout nouveau composant superposé suit le même principe.
La navigation distingue les grandes catégories par un bandeau marqué et indente leurs composants. Les filtres de statut sont quatre boutons `aria-pressed` répartis sur deux colonnes ; le mode « Comparer » est retiré. Sur petit écran, les planches trop larges défilent dans leur propre cadre sans créer de défilement horizontal de page.

### Logo Wero fourni
Le logo officiel est conservé intact sous `src/assets/logos/LogoWero_-_Maj_4_Juillet.svg`. Utiliser `AppIcon name="wero"` aux cinq tailles du kit, sans recoloration ni modification des tracés. Le Widget Wero le fournit par défaut dans son carré jaune ; la galerie Icônes et la tuile Paiement mobile le présentent également. Les flèches simples `arrow-down` et `arrow-up` sont intégrées depuis les SVG fournis, dans une zone 32 px sans modifier les tracés 17 × 20 px.

## Icônes SVG individuelles
La planche SVG du 17 décembre est extraite sans redessin : 731 groupes, 149 séries de tailles/versions. Utiliser AppIcon et ses variantes outline, flattened, compact, compact-flattened ; flattened n’est pas un état sélectionné. Choisir une taille fournie dans la galerie. Les logos et TabbarIcon restent inchangés ; voir Icones_App.md.

## Références Avenir — Virements
Les dessins International, PEL, Suivi et Plafonds sont reconstitués d’après la capture du 17 décembre, sans SVG officiel fourni. Utiliser `AvenirIcon` (`international`, `pel`, `transfer-tracking`, `transfer-limit`), en 32 px uniquement. Ils sont séparés d’AppIcon et portent dans `/icones` la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ». Le proto Virements affiche les dessins sans annotations ni encadrements de diagnostic ; cela ne confirme pas les tuiles carrées comme composant officiel. Ne pas remplacer les icônes App ou le logo Wero original par ces reconstitutions.

## Pictogrammes Contact — SVG fourni
Six dessins sont extraits de `src/assets/icons/Reco.svg`, sans redessin : `contact-assistant`, `contact-message`, `contact-location`, `contact-adviser`, `contact-help`, `contact-complaint`. Le manifeste `src/components/icons/avenir/contact-extraction.json` indique les chemins et origines ; seule la couleur monochrome est reliée à currentColor. Utiliser AvenirIcon en 32 px. Le calendrier réutilise AppIcon calendar ; chat, user et edit-note ne reproduisent pas les silhouettes spécifiques de cette référence.
Les entrées Contact ont la provenance extracted-from-supplied-svg ; les quatre entrées Virements gardent reconstructed-from-reference. La galerie affiche « DS Avenir — à revoir pour aligner avec les nouveaux pictos », jamais le proto Contact.
