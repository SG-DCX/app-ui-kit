# Composant : Libapp_Header

## Rôle & Contexte d'usage
En-tête principal de l'application mobile Société Générale (DS App), placé tout en haut du viewport (`390px`) et intégrant nativement la barre de statut système (`iOS Status Bar - iPhone`).

* **Variante Home Page (`home-tabs`) :** Utilisée sur l'écran d'accueil principal (`HP`) pour exposer les accès transverses (`Contact`, `Notification`, `Logout`) et la navigation par rubriques via l'instance imbriquée `Libapp_Tabs` (`Comptes`, `Emprunter`, `Epargner`, `Assurer`).
* **Variante Sous-page Brand (`search-actions` / `logout-only`) :** Utilisée sur les pages internes à forte identité marque avec retour arrière (`Chevron`), titre centré et actions contextuelles à droite (`Search` + `Dots`, ou `Logout` seul).
* **Variante Illustration chevauchante (`overlap`) :** Utilisée sur les fiches produit/service ou pages de détail mettant en avant un visuel encadré (`Illustration`, ex. logo partenaire/service) qui déborde à cheval sur le bord inférieur du header.
* **Variante Standard / Tunnel (`surface` — issue des écrans types) :** Fond blanc (`--color-bg-surface`) utilisé dans les parcours multi-étapes (`Simulateur de financement`, `Ouverture de compte`) et écrans secondaires (`Compte bancaire`, `Profil`), souvent suivi d'un composant Stepper.
* **Variante Pré-connexion (`preconnection`) :** En-tête de la jauge avant connexion, selon `div.pdf` : fond blanc, statut iOS noir et logo SG avec la signature « L’avenir c’est vous ». Aucun retour, titre, onglet ni action.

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
   * `Libapp_Tabs` (INSTANCE) : Barre d'onglets horizontale ancrée en bas du header (`Comptes`, `Emprunter`, `Epargner`, `Assurer`) avec indicateur blanc sous l'onglet actif.

## Propriétés & Variantes officielles
* **`variant` :**
  * `back-only` : fond rouge, barre de statut, retour à gauche et titre centré ; aucune action à droite (Profil).
  * `preconnection` : Composition officielle blanche de la jauge, sans actions ; ignore les paramètres de titre, d’onglets et d’actions.
  * `home-tabs` : Barre d'actions (`Contact`, `Notification`, `Logout`) + `Libapp_Tabs` intégré en bas.
  * `search-actions` : Retour `Chevron` + `Titre page` + actions `Search` et `Dots`.
  * `logout-only` : `Titre page` centré + action `Logout` à droite (sans chevron retour).
  * `overlap` : Retour `Chevron` + `Titre page` + médaillon `Illustration` / `Lottie` centré à cheval sur le bord inférieur.
  * `surface` *(extension écrans types)* : Fond blanc `--header-surface-bg` avec titre et icônes noirs.
* **`title` (string) :** Libellé de la page (ex. `"Titre"`, `"Compte bancaire"`). Non affiché sur `home-tabs`.
* **`tabs` & `activeTab` (pour `home-tabs`) :** Liste des onglets (`Comptes`, `Emprunter`, `Epargner`, `Assurer`) et onglet sélectionné.
* **`collapsed` (pour `home-tabs`, défaut `false`) :** Replie la rangée d’actions à hauteur nulle. La barre de statut et les rubriques restent visibles ; les actions masquées sont `inert` et `aria-hidden`.
* **`illustration` (ReactNode, pour `overlap`) :** Contenu visuel / animation Lottie du badge chevauchant.

## Dimensions & Tokens appliqués
* **Pré-connexion :** Proportions originales `390 × 82,583252`, largeur fluide plafonnée par `--header-width`, fond `--header-surface-bg`. Les dimensions intrinsèques du SVG sont conservées, sans reconstruire le logo ou les pictogrammes système. La barre de statut est une illustration de maquette, pas l’état réel du téléphone.
* **Source officielle :** `src/assets/logos/header-preconnection-source.pdf` (fichier reçu inchangé) ; rendu vectoriel `src/assets/logos/header-preconnection.svg`. Les couleurs du dessin de marque sont conservées telles que fournies : exception aux tokens pour les assets officiels, pas pour les styles du composant.
* **Largeur :** `390px` (pleine largeur viewport).
* **Zones de pictogrammes :** chaque action occupe une zone de `24px × 24px` (`--header-icon-size`), espacée de `24px` de sa voisine (`--header-icon-gap`) et placée à `16px` du bord de l'écran (`--header-icon-edge`). La rangée conserve `44px` de haut.
* **Continuité Accueil → Virements / Menu :** la rangée `logout-only` utilise la même hauteur `--header-actions-height` que les actions de l’accueil déployé. La déconnexion conserve exactement sa position horizontale et verticale lors du changement de page ; la rétraction au scroll de l’accueil reste inchangée.
* **Hauteur :**
  * Variantes standard (`search-actions`, `logout-only`, `overlap`) : `~96px` à `104px` (incluant `44px` de Status Bar iOS + `52px`–`60px` de barre de navigation) `[À confirmer sur page Measurements]`.
  * Variante `home-tabs` : `~136px` à `144px` (incluant la rangée `Libapp_Tabs` en bas) `[À confirmer]`.
  * Médaillon `Illustration` (`overlap`) : `~56px × 56px` à `64px × 64px`, débordement inférieur de `50%` (`-28px` / `-32px`), fond `--header-brand-overlap-bg` (`#FFFFFF`), border-radius `8px` à `12px` `[À confirmer]`.
* **Couleurs :**
  * Fond Brand : `var(--header-brand-bg)` (`#E9041E`)
  * Texte & Titres : `var(--header-brand-text-default)` (`#FFFFFF`)
  * Icônes : `var(--header-brand-icon)` (`#FFFFFF`)
  * Indicateur d'onglet actif : `var(--header-brand-tab-indicator)` (`#FFFFFF`)
  * Fond médaillon : `var(--header-brand-overlap-bg)` (`#FFFFFF`)

## Règles d'usage (À faire / À éviter)
* Pour la jauge pré-connexion (référence du 21 décembre), utiliser `<LibappHeader variant="preconnection-actions" />` : fond blanc, barre de statut foncée, logo de marque passé par `logo` à 16 px du bord gauche (SVG officiel uniquement, jamais redessiné), puis à droite le pictogramme info (`onInfo`, informations légales) et la cloche (`onNotifications`) avec sa pastille rouge `notificationCount`. Zones 24 × 24 espacées de 24 px, rangée de 68 px (`--header-preconnection-row-height`), pastille `--header-badge-*`. Le nom accessible de la cloche annonce le nombre de notifications non lues.
* `preconnection` (dessin officiel « L’avenir c’est vous », sans action) reste disponible ; ne pas y ajouter de logo régional ni d’actions.
* Le logo a un texte alternatif « SG — L’avenir c’est vous » ; la barre de statut illustrative n’est pas annoncée séparément. Le composant accepte les attributs HTML, `className` et une ref sur l’en-tête.
* **À faire :**
  * Conserver systématiquement la zone supérieure dédiée à la `Status Bar` iOS (`09:41`, icônes blanches sur fond rouge).
  * Limiter les actions à droite à **3 icônes maximum** (`Contact`, `Notification`, `Logout`) sur la variante `home-tabs`, et **2 icônes maximum** (`Search`, `Dots`) sur la variante `search-actions`.
  * Respecter les zones de pictogrammes : `24px × 24px`, `24px` entre deux pictogrammes, `16px` du bord. Ne pas agrandir les zones ni resserrer l'espacement.
  * Prévoir une marge supérieure (`margin-top` ou `padding-top` d'environ `32px`–`36px`) sur le premier élément de la page lorsqu'on utilise la variante `overlap` afin que le médaillon ne masque pas de texte.
* **À éviter :**
  * Ne jamais combiner un `Chevron` retour avec la barre d'onglets `Libapp_Tabs` dans le même header.
  * Ne pas dépasser 4 onglets visibles sans défilement dans `Libapp_Tabs`.
  * Ne pas utiliser de texte de titre long qui entrerait en collision avec le `Chevron` à gauche ou les icônes `Search` / `Dots` à droite.



## Mise en page (variante `home-tabs`)
* Pictogrammes d'action en 24 px dans des zones tactiles de 24 × 24 px : contact (`phone-mail`, téléphone + enveloppe), notifications, déconnexion.
* Marges de 16 px à gauche et à droite sur toutes les variantes (bord du pictogramme ou du texte).
* Rubriques : composant `LibappTabs` en `color="white"`, 16 px sous le trait.

## Rétraction au scroll de l’accueil
* Par défaut, toutes les variantes du header sont `sticky` : le header reste fixe en haut de l’écran pendant le défilement, sans se réduire. Seul l’accueil (`home-tabs`) a une particularité : il replie sa rangée d’actions au scroll. Les notifications conservent leurs 16 px initiaux sous le header.
* Au scroll vers le bas, la rangée d’actions passe de `--header-actions-height` (44 px) à zéro avec un fondu synchronisé. Au scroll vers le haut, elle se redéploie.
* La barre de statut et `LibappTabs` restent toujours visibles et cliquables. Les actions repliées ne sont ni focusables ni annoncées.
* La transition utilise `--header-collapse-duration` et `--header-collapse-easing`, avec neutralisation via `motion-reduce`.
* Le catalogue présente les états `home-tabs` déployé et rétracté ; les autres variantes ne se replient pas.

## Barre de statut (règle DCX)
Tout header intègre `LibappStatusBar` (54 px, 9:41 en SemiBold 17 px), illustrative et masquée au lecteur d'écran. La variante `preconnection` la contient déjà dans son dessin officiel.

* **Logo régional :** `src/assets/logos/Libapp_Logo_SG.svg` (143 × 28, fichier reçu inchangé) est passé à `logo` sur l’écran jauge, à sa taille intrinsèque et avec un texte alternatif.
