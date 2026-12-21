# DESIGN SYSTEM — SOCIÉTÉ GÉNÉRALE MOBILE (DS App)
> **Instructions maîtres pour Lovable (React + TypeScript + Tailwind CSS + Design Tokens W3C DTCG)**
> Ce document constitue la référence unique d'architecture mobile (`390px`), d'assemblage des écrans et d'utilisation des **32 composants du kit** de l'application mobile Société Générale (DS App).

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
    * Zone cliquable minimale de `24px × 24px` (notamment sur `Libapp_Button` `tertiary` et `Libapp_ButtonLink`).
    * Le bouton `Libapp_Button` `tertiary` doit **toujours** comporter une icône.
    * Focus clavier visible obligatoire (`focus-visible:ring-2`) sur tous les éléments interactifs.
    * Les points de carrousel (`Libapp_Carousseldot`) doivent être de vrais `<button>` avec `aria-label` explicite et différenciation de taille/forme (pas uniquement de couleur).

---

## 2. Règles d'Assemblage des Écrans Types

### A. Accueil Connecté (`HomePage` — `HP`)
1. **En-tête (`Libapp_Header` `variant="home-tabs"`) :** Bandeau rouge marque (`#E9041E`) avec Status Bar iOS, actions rapides (`Contact`, `Notification`, `Logout`) et instance `Libapp_Tabs` (`Comptes`, `Emprunter`, `Epargner`, `Assurer`). Sticky sur l’accueil : les actions se replient progressivement au scroll descendant et se redéploient à la remontée ; Status Bar et rubriques restent visibles.
2. **Notifications (sans chevauchement) :** Carrousel partagé de notifications d’alerting `Libapp_ReviveHome` (modèle unique) et de bannières `LibappRevive`, placé à `16px` sous le bas du header (aucune superposition, cf. `HomePage_Layout.md`). Les tuiles se balayent horizontalement, ne comportent pas de pastilles de pagination et se ferment individuellement.
3. **Bannière avantages (`Libapp_ReviveHomeOffers`) :** Encart `"Les offres du moment / Découvrez vos avantages"` avec bouton `"J'en profite"`.
4. **Sections de comptes (`Libapp_Widget`) :** Titres `"Mes comptes courants"`, `"Mon épargne"` suivis des tuiles de comptes et soldes.
5. **Raccourcis rapides (`Libapp_Title` `size="H2"` + `Libapp_Quickaccess`) :** Rangée horizontale d'icônes circulaires (`RIB`, `Relevés`, `Budget`, `Bourse`, `WERO`).
6. **Navigation inférieure fixe (`Libapp_Tabbar` `variant="authenticated"`) :** Ancrée en bas (`Accueil`, `Virements`, `Cartes`, `SG IA`, `Menu`). Icônes officielles `NewTabBar-SGIA.pdf` filaires par défaut, pleines noir/rouge à la sélection via `TabbarIcon` (voir `Libapp_Tabbar.md`). Réserver un `pb-[92px]` sur le conteneur défilant.

### B. Détail d'un Compte (`Compte bancaire`)
1. **En-tête blanc (`Libapp_Header` `variant="surface"`) :** Bouton retour `<`, titre `"Compte bancaire"`.
2. **Onglets de solde (`Libapp_Tabs` `type="Détails de compte"` `color="black"`) :** Bascule entre `"Solde indicatif"` et `"Solde à venir"` avec soulignement rouge `#E9041E`.
3. **Actions rapides (`Libapp_Quickaccess` `size={48}`) :** `RIB`, `Relevés`, `Budget`, `Prélèv.`.
4. **Historique des opérations (`Libapp_Tile`) :**
   * Opérations à venir / en cours : `type="CompteDetail Disabled"` (bordure pointillée).
   * Opérations comptabilisées : `type="CompteDetail"` (fond blanc `#FFFFFF`, sans pictogramme ni espace réservé à gauche, libellé en `Montserrat Bold 14px`, montant à droite).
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
3. **Options carte (`Libapp_OptionCard`) :** Cartes pleine largeur (`390×112px`) indiquant le statut (`Non souscrit` + lien `"Découvrir"` rouge, ou `Actif` vert `#29873D` + chevron).

### E. Pré-connexion (`Jauge`) & Overlays
1. **Écran pré-connexion (`Jauge`) :** En-tête blanc `Libapp_Header` `variant="preconnection"` avec barre de statut noire et logo officiel SG « L’avenir c’est vous » (référence `div.pdf`), sans titre ni actions ; solde masqué/visible, jauge de seuil, bouton inversé `Libapp_Button` `variant="primary-alt"` (`"Accéder à mes comptes"`), liens `Libapp_ButtonLink` avec chevron à droite (`"Aides & urgences"`), tuile `Libapp_Tile` `type="SoBot"`, et ouverture des mentions légales dans un `LibApp_Drawer`.
2. **Modales & Visites guidées :**
   * `Libapp_Modal` : Fenêtre centrée (`max-w-[358px]`, rayon `16px`) pour confirmations et mises en avant de services (ex. `WERO`).
   * `LibApp_Drawer` : Panneau coulissant depuis le bas (*Bottom Sheet*) pour listes d'options et informations légales.
   * `Libapp_AppTour` & `Tooltips` : Parcours de découverte fonctionnelle (plein écran `#010035` à 60% ou bulle fléchée `265×180px` avec tag `"1/2"`). `TooltipsSpotlight` ajoute à la bulle le voile #010035 à 60 %, une découpe réellement cliquable autour de la cible et les barres système blanches au-dessus du voile.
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
| **Actions & Boutons** | `Libapp_ButtonIcon` | `LibappButtonIcon.tsx` | `Libapp_ButtonIcon.md` | Bouton rond icône seule (`32×32px`, `Primary`, `Secondary`, `Tertiary`) |
| **Actions & Boutons** | `Libapp_ButtonLink` | `LibappButtonLink.tsx` | `Libapp_ButtonLink.md` | Lien d'action textuel (`min-h: 24px`, icône `Left`/`Right`/`Inactive`, thème `Default`/`Dark`) |
| **Actions & Boutons** | `Libapp_Quickaccess` | `LibappQuickaccess.tsx` | `Libapp_Quickaccess.md` | Raccourci circulaire (`58×88px` taille `56`, `58×78px` taille `48`) avec libellé court |
| **Formulaires & Saisie** | `Libapp_Input` | `LibappInput.tsx` | `Libapp_Input.md` | Champ universel (`Field`, `Search`, `Quantity`, `Password`, `Inputs transfert`, `Inputs price`, `Inputs Action`) |
| **Formulaires & Saisie** | `Libapp_Searchbar` | `LibappSearchbar.tsx` | `Libapp_Searchbar.md` | Pilule de `48px`, deux contextes, titre facultatif, croix grise sans contour et loupe rouge de `32px` |
| **Formulaires & Saisie** | `Libapp_Checkbox` | `LibappCheckbox.tsx` | `Libapp_Checkbox.md` | Case à cocher `24×24px` avec libellé et gestion d'erreur |
| **Formulaires & Saisie** | `Libapp_Secretcode` | `LibappSecretcode.tsx` | `Libapp_Secretcode.md` | Saisie code secret 6 pastilles (`358×32px`) avec bouton `Delete` |
| **Cartes & Tuiles Métier** | `Libapp_Tile` | `LibappTile.tsx` | `Libapp_Tile.md` | Tuile de liste `358px` (`CompteDetail` `76px`, `CompteDetail Disabled`, `SoBot` `80px`, `Tile Avatar` `96px`) |
| **Cartes & Tuiles Métier** | `Libapp_GroupTile` | `LibappGroupTile.tsx` | `Libapp_GroupTile.md` | Carte `350px` regroupant 2 à 7 tuiles navigables (visuel `49px`, label H3, texte, chevron) séparées par un filet ; options `showVisual` / `showText`. **À utiliser pour toute liste de tuiles groupées (ex. Menu).** |
| **Cartes & Tuiles Métier** | `Libapp_Widget` | `LibappWidget.tsx` | `Libapp_Widget.md` | Section de la Home : titre H2 + carte (12 types : Epargne, Compte avec cartes rattachées, Crédit, services, Cashback, Wero). |
| **Cartes & Tuiles Métier** | `Libapp_ProfileCard` | `LibappProfileCard.tsx` | `Libapp_ProfileCard.md` | Carte profil du Menu : avatar 64 px, identité navigable, chevron 16 px et dernière connexion. |
| **Cartes & Tuiles Métier** | `Libapp_AmountTile` | `LibappAmountTile.tsx` | `Libapp_AmountTile.md` | Tuile plafond financier (`340px`) avec ventilation ou `Libapp_ProgressBar` et CTA `Augmenter` |
| **Cartes & Tuiles Métier** | `Libapp_CB Detail` | `LibappCBDetail.tsx` | `LibappCBDetail.md` | Visuel carte bancaire (`286×176px`) + 2 actions (`Changer ma carte`, `Ajouter une option`) |
| **Cartes & Tuiles Métier** | `Libapp_OptionCard` | `LibappOptionCard.tsx` | `Libapp_OptionCard.md` | Carte option carte pleine largeur (`390×112px`) avec visuel gauche et statut `Actif` / `Non souscrit` |
| **Cartes & Tuiles Métier** | `Libapp_ReviveHome` | `LibappReviveHome.tsx` | `Libapp_ReviveHome.md` | Modèle unique d’alerting (316 × 136 px), date et croix en haut, pictogramme carré, compte et titre |
| **Cartes & Tuiles Métier** | `Libapp_ReviveHomeOffers` | `LibappReviveHomeOffers.tsx` | `Libapp_ReviveHomeOffers.md` | Bannière `"Les offres du moment"` (pleine largeur, sans arrondis) avec CTA `"J'en profite"` ou chevron |
| **Feedback & Progression** | `Libapp_Jauge` | `LibappJauge.tsx` | `Libapp_Jauge.md` | Jauge de seuil en arc à extrémités arrondies pour la pré-connexion |
| **Feedback & Progression** | `Libapp_ProgressBar` | `LibappProgressBar.tsx` | `Libapp_ProgressBar.md` | Barre de progression linéaire (`288×56px`) avec `%` en `Montserrat Bold 14px` et piste verte `#29873D` |
| **Feedback & Progression** | `Libapp_Carousseldot` | `LibappCarousseldot.tsx` | `Libapp_Carousseldot.md` | Pagination interactive accessible (`212×33px`, boutons tactiles `32×32px`) |
| **Feedback & Progression** | `Libapp_MessageInfo` | `LibappMessageInfo.tsx` | `Libapp_MessageInfo.md` | Encart d'information contextuelle, version Info unique (fond bleu clair, contour bleu, titre et liens facultatifs) |
| **Feedback & Progression** | `Libapp_Toaster` | `LibappToaster.tsx` | `Libapp_Toaster.md` | Notification flottante temporaire (`358px`, `bottom: 92px`, bouton fermeture RGAA `24×24px`) |
| **Feedback & Progression** | `Tag` (`WIP_Tag`) | `Tag.tsx` | `Tag.md` | Badge/étiquette compacte (`Filled` / `Stroke`, couleurs `Red`, `Grey`, `Default`, `Light`) |
| **Modales & Onboarding** | `Libapp_Modal` | `LibappModal.tsx` | `Libapp_Modal.md` | Modale centrée (`max-w-[358px]`, rayon `16px`, overlay `rgba(0,0,0,0.4)`) |
| **Modales & Onboarding** | `LibApp_Drawer` | `LibAppDrawer.tsx` | `LibApp_Drawer.md` | Panneau coulissant inférieur (*Bottom Sheet*, rayon supérieur `16px`, Safe Area iOS) |
| **Modales & Onboarding** | `Libapp_AppTour` | `LibappAppTour.tsx` | `LibappAppTour.md` | Écran d'accueil tour guidé plein écran (`#010035` à 60%) avec carte centrée et 2 CTA |
| **Modales & Onboarding** | `Tooltips` | `Tooltips.tsx` | `Tooltips.md` | Bulle d'aide fléchée (`265×180px`) avec `Tag` compteur (`1/2`), croix `24×24px` et bouton `Suivant` |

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

## Règles DCX en vigueur (mises à jour designers)

* **Fond de page :** `#FBFBFB` (`--color-bg-default` → `--primitive-color-grey-50`), jamais le gris `#F4F5F6` des maquettes.
* **Accueil :** cartes et notifications à `16px` sous le header, sans chevauchement.
* **Notifications de l'accueil :** modèle unique d’alerting `Libapp_ReviveHome`, partagé avec les bannières `LibappRevive` dans le carrousel (316 × 136 px, 5 tuiles maximum), sans pastilles, fermeture individuelle ; retrait lorsque toutes les tuiles sont fermées.
* **Bannières Revive (`Libapp_ReviveHomeOffers`) :** fond `#F1F1FA` (`--reviveoffers-bg`), sans filet ni coins arrondis, de bord à bord sur l'accueil.
* **Ombre des tuiles et bannières :** toutes les tuiles, cartes et bannières Revive portent l'ombre DCX `Elevated/Default` (`--shadow-elevated` = `0 2px 4px rgba(0,0,0,0.12)`).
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

> Complète les sections précédentes sans les répéter. Cible : iOS en priorité, 390 px.

### Grille et contenu
* Grille de **4 colonnes**, marges latérales de **16 px**, aucun défilement horizontal de page.
* Pas de H1/H2/H3 web : styles de texte natifs (titre d'écran, titre de section, corps, légende), titres plus petits qu'en web, corps ≥ 16 px. Les titres restent annoncés comme titres au lecteur d'écran (`role="heading"`).
* Information claire et concise : l'utilisateur est dans son espace connecté.

### Couleurs et icônes
* Une seule couleur d'accent, réservée aux éléments interactifs et à l'action principale.
* Icônes toujours filaires (`AppIcon`) ; seule exception, l'onglet actif de la TabBar en version pleine.

### Boutons
* **Jamais d'état `disabled`** : le bouton reste actif ; au clic invalide, afficher l'erreur (texte + icône sous chaque champ concerné, focus et défilement vers le premier champ en erreur, toaster d'erreur si aucun champ précis n'est en cause).
* Placé en bas d'écran (zone du pouce) : `primary` et `secondary` en taille **fixe** 248 × 48 ou 120 × 36 ; la largeur ne varie jamais avec le texte.
* Texte et icône restent sur **une seule ligne**, sans jamais être tronqués (pas de « … ») : 22 caractères maximum en grand, 10 en petit.
* Jamais deux boutons côte à côte (empilement vertical, action principale en premier), sauf barre d'action sticky.
* Libellé concis qui dit ce que l'on obtient (« Valider le virement »), jamais « OK » seul.

### Clavier et champs
* Dès qu'un champ est actif, le bouton de validation reste **obligatoirement visible juste au-dessus du clavier** (barre fixe calée sur `window.visualViewport` et `env(safe-area-inset-bottom)`).
* Contour des champs : contraste ≥ **3:1** ; libellé visible (pas uniquement un placeholder).

### Toaster
* Arrive par le bas, au-dessus de la TabBar ou de la barre d'action ; plusieurs statuts avec icône ; `role="status"` (ou `role="alert"` pour une erreur).

### Accessibilité — RAAM 1.1 (référentiel mobile, aligné EN 301 549 / WCAG)
* **Couleurs (thème 3)** : contraste texte ≥ 4,5:1 (3:1 texte large) ; composants, icônes et contours ≥ 3:1 ; l'information n'est jamais donnée par la couleur seule.
* **Images (thème 1)** : images porteuses de sens avec alternative ; images décoratives masquées (`alt=""`, `aria-hidden`).
* **Composants (thème 5)** : chaque élément interactif a un nom accessible (`aria-label` sur les boutons-icônes), un rôle et un état restitués (sélectionné, ouvert, coché).
* **Cibles tactiles** : 24 × 24 px minimum (rappel du kit), 44 × 44 px recommandés pour les actions principales, espacement suffisant entre cibles.
* **Formulaires (thème 9)** : libellé visible associé au champ ; erreurs en texte reliées au champ (`aria-invalid`, `aria-describedby`) ; format attendu indiqué.
* **Navigation et lecture (thèmes 10-11)** : ordre de lecture et de focus logique, focus visible, retour en haut à gauche, pas de piège au focus dans les drawers et modales.
* **Présentation (thème 8)** : la mise en page tient avec le texte agrandi (Dynamic Type / police système) et en orientation portrait comme paysage, sans perte d'information.
* **Messages de statut** : toasters et mises à jour dynamiques annoncés au lecteur d'écran (VoiceOver / TalkBack) sans déplacer le focus.
* **Gestes** : toute action par balayage (carrousel, fermeture) a une alternative par simple appui (pastilles, bouton fermer).
* **Temps** : pas de contenu qui avance automatiquement sans moyen de le mettre en pause.

- Pictogrammes : 5 tailles seulement (16, 24, 32, 48, 64 px), marges intérieures 1 / 1,5 / 2 / 3 / 4 px, traits 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px, dessin centré qui remplit la zone utile sur un axe. Voir `Icones_App.md`.
- Code secret : grandes étoiles pleines dans des ronds de 32 px, remplissage animé, effacement chiffre par chiffre jamais désactivé, « Valider » toujours actif avec erreur rouge (saisie incomplète ou code incorrect). Voir `Libapp_Secretcode.md`.
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.

- **Barres système** : header = `LibappStatusBar` (54 px) en haut ; tab bar, drawers et barres d’action bas = `LibappHomeIndicator` (34 px). Toujours présentes, car la ligne de flottaison en dépend.

- **Accès rapides** : rond 56 × 56, picto 32 px, libellé Source Sans Pro SemiBold 16 px, une seule taille.

- **Pictogrammes** : noirs (`--color-icon-primary`) par défaut, jamais rouges. Exceptions : logos de marque (Carbo, Banxup…) en couleurs, icônes de statut (succès, alerte, erreur), accents des icônes sélectionnées de la tab bar.

### Bannières Revive et « Les offres du moment »
- `LibappRevive` : bannière publicitaire ciblée, 3 variantes A/B/C, hauteur fixe 136 px dans tous les usages, largeur 316 px à l'accueil et pleine largeur sur Connexion et Carte bancaire (fiche `Libapp_Revive.md`).
- Carrousel d'accueil : notifications + Revive, 5 tuiles maximum.
- `LibappReviveHomeOffers` (« Les offres du moment ») : 76 px, bord à bord sur #F1F1FA, **sans ombre portée, sans pictogramme**, bouton rouge arrondi, croix facultative (`onDismiss`) ; sous-titre retiré sous 340 px.
- Carousseldot : actif = disque rouge plein cerclé de rouge, inactifs = anneaux gris ; posé sur fond blanc, un point par élément.
- `LibappReviveCategory` est retiré du kit.

### Paiement mobile — référence du 16 décembre 2026
Wero : carte blanche ombrée sans contour extérieur, carré jaune 49 px et chevron gris. Trois colonnes d’actions : cercles blancs Demander et QR code, cercle rouge Envoyer ; cercles 56 px, pictogrammes 32 px, libellés SemiBold 16 px à 8 px. QR : `qr-code-scan`. Logo officiel et flèches simples fournis : `wero`, `arrow-down` (Demander) et `arrow-up` (Envoyer). Les flèches sont disponibles dans la zone 32 px. Voir `Libapp_Widget.md`.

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
