# DESIGN SYSTEM — SOCIÉTÉ GÉNÉRALE MOBILE (DS App)
> **Instructions maîtres pour Lovable (React + TypeScript + Tailwind CSS + Design Tokens W3C DTCG)**
> Ce document constitue la référence unique d'architecture mobile (`390px`), d'assemblage des écrans et d'utilisation des **34 composants du kit** de l'application mobile Société Générale (DS App).

---

## 1. Architecture Globale & Gabarit Mobile (`390px`)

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
| Fonds, filets, voiles | `--color-bg-subtle`, `-muted`, `-dark`, `-strong`, `-highlight`, `--color-border-divider`, `--color-overlay-default`, `-tour` | Pistes, tags, séparateurs, fenêtres |

Seules les dimensions propres à un seul dessin restent reliées à une primitive : carte bancaire, jauge, éléments du téléphone, interrupteurs système.

Pour une maquette, utiliser ces tokens entre les composants. Ne pas utiliser de valeur intermédiaire (6, 10, 14 ou 20 px) : prendre le token le plus proche. Les croix de fermeture de Drawer, Modal, AppTour et Revive utilisent `AppIcon name="close" size={16}`.

## Règles DCX en vigueur (mises à jour designers)

* **Fond de page :** `#FBFBFB` (`--color-bg-default` → `--primitive-color-grey-50`), jamais le gris `#F4F5F6` des maquettes.
* **Accueil :** cartes et notifications à `16px` sous le header, sans chevauchement.
* **Notifications de l'accueil :** modèle unique d’alerting `Libapp_ReviveHome`, partagé avec les bannières `LibappRevive` dans le carrousel (316 px de large, 136 px de haut au minimum, 5 tuiles maximum), sans pastilles, fermeture individuelle ; retrait lorsque toutes les tuiles sont fermées.
* **Bannières Revive (`Libapp_ReviveHomeOffers`) :** fond `#F1F1FA` (`--reviveoffers-bg`), sans filet ni coins arrondis, de bord à bord sur l'accueil (`banner`) ; la variante `offer` est une carte blanche dans les marges.
* **Ombre des tuiles et bannières :** les tuiles, cartes et bannières Revive portent l'ombre DCX `Elevated/Default` (`--shadow-elevated` = `0 2px 4px rgba(0,0,0,0.12)`). Exception officielle : `LibappTile` `CompteDetail À venir` utilise un contour pointillé, sans ombre ni opacité réduite.
* **Ombre des drawers :** les panneaux ouverts et repliés utilisent `--drawer-shadow` (alias de `--shadow-drawer`) : X `2px`, Y `-2px`, flou `13,8px`, étalement `-3px`, noir à `20%`. Ne pas changer l’ombre des tuiles et bannières pour appliquer cette règle.
* **Raccourcis de l'accueil :** zone complète blanche de bord à bord (`--color-bg-surface`), reste de la page sur `--color-bg-default`. `Libapp_Quickaccess` conserve sa pastille `#F1F1FA` et son ombre relevée. Pictogrammes : `file-rib`, `file-euro`, `donut-chart`, `coins-trend`, `carbo-tree` pour l’arbre Carbo, `users` pour Banxup ; voir `Libapp_Quickaccess.md`.
* **Listes groupées (menu, services) :** `Libapp_GroupTile`, jamais des `Libapp_Tile` empilées.
* **Sections de l'accueil (comptes courants, épargne, crédit, services, cashback, paiement mobile) :** `Libapp_Widget` (fiche `Libapp_Widget.md`). Les comptes courants affichent la ligne du compte puis les cartes rattachées dans la même carte. Débit différé : montant à droite ; débit immédiat : tag « Débit immédiat » et chevron à droite à la place du montant.
* **Boutons et libellés d'action :** texte en SemiBold (600), jamais en Bold.
* **Libellés de champ (`Libapp_Input`, `Libapp_Searchbar`) :** Regular (400) en `16px` (`--input-label-font-weight`, `--input-label-font-size`), jamais en SemiBold.
* **Searchbar :** deux versions, sans contour sur header rouge ou avec contour gris sur fond blanc ; titre facultatif hors header seulement. Pilule de `48px`, loupe et croix de `32 × 32px`, espacées de `8px` avec `8px` de retrait intérieur. Croix foncée sur cercle gris clair sans contour. Le bouton pleine hauteur reste réservé aux styles Search / Inputs Action de Libapp_Input.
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
Les pages de ressources `/notice` et `/icones` utilisent un gabarit web large, cohérent avec `/kit-ui-app`, sans cadre de téléphone. La règle du cadre de 390 px reste applicable aux aperçus de l’application et aux exemples mobiles. Les pictogrammes du sommaire Kit UI App utilisent le token noir `--color-icon-primary`, pas le rouge marque.

Dans `/composants`, Toaster, Modal, AppTour et Drawer sont affichés ouverts dans un cadre mobile (jamais par-dessus toute la page), avec un bouton « Rejouer » sous le cadre pour rejouer leur apparition. Tout nouveau composant superposé suit le même principe.
La navigation distingue les grandes catégories par un bandeau marqué et indente leurs composants. Les filtres de statut sont quatre boutons `aria-pressed` répartis sur deux colonnes ; le mode « Comparer » est retiré. Sur petit écran, les planches trop larges défilent dans leur propre cadre sans créer de défilement horizontal de page.

### Logo Wero fourni
Le logo officiel est conservé intact sous `src/assets/logos/LogoWero_-_Maj_4_Juillet.svg`. Utiliser `AppIcon name="wero"` aux cinq tailles du kit, sans recoloration ni modification des tracés. Le Widget Wero le fournit par défaut dans son carré jaune ; la galerie Icônes et la tuile Paiement mobile le présentent également. Les flèches simples `arrow-down` et `arrow-up` sont intégrées depuis les SVG fournis, dans une zone 32 px sans modifier les tracés 17 × 20 px.

## Icônes SVG individuelles
La planche SVG du 17 décembre est extraite sans redessin : 731 groupes, 149 séries de tailles/versions. Utiliser AppIcon et ses variantes outline, flattened, compact, compact-flattened ; flattened n’est pas un état sélectionné. Choisir une taille fournie dans la galerie. Les logos et TabbarIcon restent inchangés ; voir Icones_App.md.

## Références Avenir — Virements
Les dessins International, PEL, Suivi et Plafonds sont reconstitués d’après la capture du 17 décembre, sans SVG officiel fourni. Utiliser `AvenirIcon` (`international`, `pel`, `transfer-tracking`, `transfer-limit`), en 32 px uniquement. Ils sont séparés d’AppIcon et portent dans `/icones` la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ». Le proto Virements affiche les dessins sans annotations ni encadrements de diagnostic ; cela ne confirme pas les tuiles carrées comme composant officiel. Ne pas remplacer les icônes App ou le logo Wero original par ces reconstitutions.

### MessageInfo — référence du 17 décembre 2026
Une seule version Info : le titre facultatif, le texte et les liens facultatifs sont intégrés dans le même fond bleu, alignés à droite de l’icône. Composer les actions avec ButtonLink gris et souligné, sans troncature ; la fermeture facultative masque tout l’encart. Dans le Menu, reprendre « Rubriques déplacées » et les trois liens de la capture. Voir Libapp_MessageInfo.md.

## Pictogrammes Contact — SVG fourni
Six dessins sont extraits de `src/assets/icons/Reco.svg`, sans redessin : `contact-assistant`, `contact-message`, `contact-location`, `contact-adviser`, `contact-help`, `contact-complaint`. Le manifeste `src/components/icons/avenir/contact-extraction.json` indique les chemins et origines ; seule la couleur monochrome est reliée à currentColor. Utiliser AvenirIcon en 32 px. Le calendrier réutilise AppIcon calendar ; chat, user et edit-note ne reproduisent pas les silhouettes spécifiques de cette référence.
Les entrées Contact ont la provenance extracted-from-supplied-svg ; les quatre entrées Virements gardent reconstructed-from-reference. La galerie affiche « DS Avenir — à revoir pour aligner avec les nouveaux pictos », jamais le proto Contact.
