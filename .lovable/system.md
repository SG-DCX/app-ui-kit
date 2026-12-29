# SG DS App / LibApp
La famille Revive entière (LibappRevive, LibappReviveHome et LibappReviveHomeOffers) est Prochain — bientôt développé, sans développement immédiat. Conserver cette classification dans le catalogue et signaler ses usages dans les maquettes sans changer les dimensions ni les visuels.

Tooltips accepte arrowOffset (pourcentage le long du bord choisi par position, centré par défaut). TooltipsSpotlight l’aligne automatiquement vers la cible après placement dans le cadre ; ne pas compenser dans les pages par des surcharges CSS. Le titre est SemiBold, la croix fait 16 px dans une zone tactile de 24 px et l’ombre suit aussi la pointe. Voir Tooltips.md.

La carte d’identité du Menu est `LibappProfileCard`, réutilisable et exportée par le kit, sans mention Manquant. Elle intègre l’avatar officiel, le nom, le sous-titre et la dernière connexion. Voir `Libapp_ProfileCard.md` ; ne pas recréer cette composition dans les maquettes.

Les drawers ouverts et repliés utilisent leur ombre dédiée `--drawer-shadow`, distincte de `--shadow-elevated` des tuiles et bannières. Ne pas masquer cette ombre avec un conteneur intermédiaire ; voir la fiche LibApp_Drawer.md.

Utiliser les composants exportés par la bibliothèque plutôt que des copies. Le thème partagé est `src/theme.css`, importé par le barrel et par la feuille de l’aperçu : tokens, polices locales et correspondances Tailwind v4. Les consommateurs utilisent Tailwind v4 avec son plugin Vite et `@import "tailwindcss"` dans leur feuille principale ; importer également `@/design-system/{slug}/theme.css` dans cette feuille pour que Tailwind y lise la déclaration `@source` et compile les classes des composants copiés. Un import direct de composant doit aussi charger ce thème. Ne pas importer `src/styles.css`, qui contient les styles propres à l’aperçu. Les polices sont sous `src/assets/fonts/` avec leurs licences, sans chargement Google Fonts à ajouter. Ne jamais écrire de couleurs hexadécimales dans les composants ou les pages ; utiliser les tokens du kit. Les libellés de champs sont Regular, les actions SemiBold. Préserver les libellés accessibles complets même lorsque leur affichage est tronqué.

Les champs Input et Searchbar acceptent `infoText` pour une aide contextuelle optionnelle. Ils composent le déclencheur partagé LibappFieldInfo : icône info officielle, activation au toucher ou au clavier, fermeture par Échap ou hors de la bulle, retour du focus. Cette aide ne remplace ni le libellé ni le message d’erreur. Searchbar ne montre pas de libellé supplémentaire dans un header ; sur fond blanc son titre est facultatif. Ses boutons loupe et effacement font 32 × 32 px avec 8 px entre eux et 8 px de retrait intérieur, dans une pilule de 48 px. La croix est foncée sur un cercle gris clair sans contour. Le header rouge utilise un champ blanc sans contour ; la version sur fond blanc conserve son contour gris. La règle du bouton pleine hauteur concerne seulement les styles Search et Inputs Action de LibappInput, pas Searchbar.

Utiliser les icônes officielles AppIcon et TabbarIcon. Les variantes filaires de navigation doivent rester optiquement homogènes ; les variantes sélectionnées conservent leurs silhouettes pleines et accents de marque. Ne pas simuler une sélection en remplissant la variante filaire.

ReviveHome possède uniquement le modèle d’alerting : date et croix en haut, pictogramme dans un carré gris clair, compte gris et titre gras. Date et fermeture obligatoires, aucun autre variant. Les alertings partagent le carrousel avec les bannières LibappRevive (316 px de large, 136 px de haut au minimum, 5 tuiles maximum), sans pastilles. Conserver les hauteurs minimales tokenisées de ReviveHome et LibappRevive pour accueillir le texte agrandi. La bannière distincte Les offres du moment utilise 76 px au minimum, s’empile sous 340 px ; sa variante offer utilise 56 px au minimum dans les marges. La famille reste signalée Prochain. Préserver les gouttières de leur zone défilante pour ne pas couper les ombres.

Pour une étape de visite guidée pointant un élément de l’écran, composer `TooltipsSpotlight` avec `targetRef`. Son voile #010035 à 60 % comporte une vraie découpe arrondie qui laisse uniquement la cible visible et cliquable ; les barres système sont blanches au-dessus du voile. Ne pas simuler cette découpe avec un fond opaque posé sur la cible.

La documentation détaillée du kit est conservée dans `docs/design-system/LOVABLE_KNOWLEDGE.md` et les fiches associées. Les références sous `.lovable/rules/` sont produites lors de la publication ; ne pas les modifier à la main. Le catalogue `/composants` et les maquettes sont des surfaces de vérification, non des composants à réutiliser.

La jauge avant connexion utilise LibappHeader avec variant="preconnection" : en-tête blanc et dessin officiel SG avec signature, sans titre ni actions. Le SVG de référence sous src/assets/logos conserve les tracés fournis et les proportions intrinsèques ; ne pas recréer le logo. La barre de statut du dessin est illustrative, jamais une lecture de l’état système. Voir Libapp_Header.md pour les usages.

- Pictogrammes : 5 tailles seulement (16, 24, 32, 48, 64 px), marges intérieures 1 / 1,5 / 2 / 3 / 4 px, traits 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px, dessin centré qui remplit la zone utile sur un axe. Voir `Icones_App.md`.
- Code secret : grandes étoiles pleines dans des ronds de 32 px, remplissage animé, effacement chiffre par chiffre jamais désactivé, « Valider » toujours actif avec erreur rouge (saisie incomplète ou code incorrect). Voir `Libapp_Secretcode.md`.
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.
- Widget Compte : une carte à débit différé affiche son montant ; `cards[].variant="immediate"` affiche le tag « Débit immédiat » et un chevron à droite à la place du montant.
- Widget Wero : carte blanche sans contour, carré jaune pour le logo officiel, chevron gris, filet intérieur et trois actions avec libellés. Cercles 56 px et pictogrammes 32 px, blancs pour Demander et QR code, rouge pour Envoyer. Le QR utilise `qr-code-scan` ; ne pas remplacer les flèches simples par un avion ou un téléchargement avec bac. Les dessins officiels manquants restent signalés dans les aperçus.
- Raccourci Carbo : utiliser `AppIcon name="carbo-tree"`, arbre fourni et décliné aux cinq tailles DCX, sans sa pastille d’origine ; le Quickaccess porte déjà le fond et l’ombre. Garder `carbo` pour le logo de marque.

- Logo Wero : utiliser `AppIcon name="wero"`, disponible aux cinq tailles officielles. Préserver proportions, couleurs et dégradés du SVG fourni, sans épaissir ses lettres. Le Widget Wero le fournit par défaut ; `service.visual` reste prioritaire.

- Code secret : nouveau composant classé Prochain — bientôt développé. Ses usages en maquettes doivent afficher ce statut, sans changer la logique de démonstration.

Les SVG de la nouvelle planche sont dans components/icons/sheet : utiliser AppIcon avec variant="outline" (défaut), "flattened", "compact" ou "compact-flattened" uniquement aux tailles disponibles. Les tracés et graisses source ne doivent pas être régénérés ; flattened n’est pas un état sélectionné. Les références source et les tailles sont dans icon-sheet.ts / sheet/inventory.json. Ne pas changer les logos ni TabbarIcon pour cette planche.

## Références Avenir — Virements
Les dessins International, PEL, Suivi et Plafonds sont reconstitués d’après la capture du 17 décembre, sans SVG officiel fourni. Utiliser `AvenirIcon` (`international`, `pel`, `transfer-tracking`, `transfer-limit`), en 32 px uniquement. Ils sont séparés d’AppIcon et portent dans `/icones` la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ». Le proto Virements affiche les dessins sans annotations ni encadrements de diagnostic ; cela ne confirme pas les tuiles carrées comme composant officiel. Ne pas remplacer les icônes App ou le logo Wero original par ces reconstitutions.

## MessageInfo
Utiliser le MessageInfo unique en version Info, avec titre, liens et fermeture facultatifs. Fournir les actions par `links` (libellé et callback) : le composant compose ButtonLink dans son fond bleu et son contour, jamais à l’extérieur. Le titre, le texte et les liens s’alignent à droite de l’icône ; les liens gris soulignés sont SemiBold en 14 px (convention native 14 pt). Utiliser la croix officielle de 16 px dans une cible de 24 px sur la première ligne uniquement : le texte et les liens utilisent toute la colonne dessous. Les liens du Menu restent sur une ligne à 390 px ; autoriser le repli sans troncature sur petit écran ou texte agrandi. Sans titre ni liens, conserver le message simple. Voir Libapp_MessageInfo.md.

Input peut utiliser `labelPresentation="hidden"` si un titre visible fournit déjà la question ; conserver toujours le libellé associé, et utiliser `inputMode="numeric"` pour une saisie numérique. Voir Libapp_Input.md.

## Pictogrammes Contact — SVG fourni
Six dessins sont extraits de `src/assets/icons/Reco.svg`, sans redessin : `contact-assistant`, `contact-message`, `contact-location`, `contact-adviser`, `contact-help`, `contact-complaint`. Le manifeste `src/components/icons/avenir/contact-extraction.json` indique les chemins et origines ; seule la couleur monochrome est reliée à currentColor. Utiliser AvenirIcon en 32 px. Le calendrier réutilise AppIcon calendar ; chat, user et edit-note ne reproduisent pas les silhouettes spécifiques de cette référence.
Les entrées Contact ont la provenance extracted-from-supplied-svg ; les quatre entrées Virements gardent reconstructed-from-reference. La galerie affiche « DS Avenir — à revoir pour aligner avec les nouveaux pictos », jamais le proto Contact.

Input affiche une coche officielle verte cerclée et une confirmation accessible avec `state="Valid"`, en conservant le contour neutre. Le parent décide de la validité : ne pas appliquer la limite de huit chiffres de la Connexion à tous les champs.

## Onglets
LibappTabs possède deux variantes : `black`, version de référence sur fond clair avec trait actif rouge, et `white`, réservée au header rouge avec trait actif blanc. La variante `neutral` a été retirée du kit dans la version GitHub actuelle ; ne plus l’utiliser. Maximum quatre rubriques, police Source Sans Pro, marges et intervalle intégrés de 16 px, trait actif de 2 px sans arrondi. Le pictogramme Prélèvements est `AvenirIcon name="direct-debit"` (SVG Avenir web fourni, 32 px).

## Focus et actions
Utiliser les classes communes de tokens.css : libapp-focus pour les contrôles pleins, libapp-focus-text pour les liens et actions sans fond, libapp-focus-icon pour les pictogrammes seuls, libapp-focus-inset pour les éléments adjacents. Ajouter libapp-focus-inverse sur fond rouge ou foncé. Ne pas recréer un anneau local. Drawer, Modal et AppTour utilisent le focus partagé de use-dialog-focus.

LibappButtonAction est le bouton compact associé à un objet, notamment sous la carte bancaire. Deux actions peuvent être côte à côte, comme les Quickaccess ; les autres boutons s’empilent. Utiliser les tokens buttonaction et AppIcon 16 px, jamais une copie de ce bouton dans une page.

Le compteur de Tooltips compose désormais Tag neutral, annoncé « Étape 1 sur 3 » ; ne plus le décrire comme un dessin indépendant ni imposer une graisse différente pour le numéro courant. Sans ctaLabel explicite, l’action affiche « Suivant », puis « Terminer » à la dernière étape. Voir Tooltips.md.
