# Bibliothèque d’icônes App

## Source et périmètre

### Logo Wero officiel
Le fichier `LogoWero_-_Maj_4_Juillet.svg` est conservé intact sous `src/assets/logos/`. `AppIcon name="wero"` le propose aux cinq tailles du kit, avec proportions, couleurs et dégradés de marque préservés. Ce logo plein ne reçoit pas de modification de graisse. Régénération ciblée : `python3 scripts/generate-app-icons.py --only wero`. Ce jeu historique comprend 73 entrées ; les ajouts de la planche SVG et les deux flèches portent la galerie à 81 noms.

### Ajout fourni le 16 décembre 2026 : arbre Carbo
`carbo-tree` provient du fichier utilisateur `App_Wero.svg` (le dessin est un arbre, pas le logo Wero). L’original est conservé sans modification dans `src/assets/icons/App_Wero.svg`. Les deux tracés de l’arbre sont isolés de la pastille et de son filtre, fournis par le composant Quickaccess. Le générateur ajuste leur graisse depuis le trait source de 2 px vers les traits DCX 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px et centre le dessin dans les cinq zones utiles. Régénération ciblée : `python3 scripts/generate-app-icons.py --only carbo-tree`. Le logo `carbo` n’est pas remplacé.

Les **70 pictogrammes** de cette bibliothèque sont extraits en vectoriel de la planche officielle `icones_app.pdf` (export Figma du 8 décembre 2026). Les tracés d’origine sont conservés dans `src/components/icons/svg/`. Le composant d’accès est `src/components/icons/AppIcon.tsx` et la galerie visible dans le projet est `/icones`.

Cette bibliothèque est un **primitive du kit** : elle ne modifie pas le nombre de 34 composants LibApp documentés.

## Utilisation obligatoire

Dans les maquettes et les composants du kit, utiliser `AppIcon` dès qu’un pictogramme officiel correspond au besoin. Ne pas recréer ou substituer un pictogramme Lucide lorsque l’icône existe dans cette bibliothèque.

```tsx
import { AppIcon } from "@/components/icons/AppIcon";

<AppIcon name="file-rib" size={24} />
<AppIcon name="chevron-down" className="-rotate-90" />
<AppIcon name="info" label="Information" />
```

* `name` est strictement limité aux noms recensés ci-dessous.
* `size` vaut `24` par défaut. Les cinq tailles admises sont `16`, `24`, `32`, `48`, `64` ; choisir une taille réellement fournie pour la variante.
* Le `viewBox` conserve la zone du dessin à sa taille source ; les tracés ne doivent pas être modifiés.
* Les pictogrammes monochromes utilisent `currentColor` et héritent des tokens de couleur du composant hôte.
* Les logos `carbo` et `banxup` conservent leurs couleurs de marque d’origine.
* Sans `label`, l’icône est décorative et masquée aux technologies d’assistance. Avec `label`, elle expose ce nom accessible.
* La nouvelle planche fournit les quatre chevrons : `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`. Les rotations existantes restent compatibles. En 16 px (`outline` et `compact`), `chevron-left` est le symétrique exact du chevron droit fourni pour les tuiles : même taille, même épaisseur.

## Inventaire des 70 noms

### Comptes, paiements et budget

| Nom | Usage |
| --- | --- |
| `file-euro` | Document ou relevé avec symbole euro |
| `file-euro-text` | Relevé ou document financier détaillé |
| `file-rib` | RIB |
| `transfer-euro` | Transfert ou virement |
| `cash-stack-euro` | Espèces et liquidités |
| `money-bag-euro` | Montant ou capital |
| `money-bag-pel` | Plan d’épargne logement |
| `euro-circle` | Produits, services ou montant en euros |
| `payment-schedule` | Échéance ou prélèvement programmé |
| `coins-trend` | Bourse et évolution du capital |
| `donut-chart` | Budget et répartition |
| `hands-euro` | Aide, gestion ou épargne accompagnée |
| `hand-money-bag` | Versement ou apport |
| `wallet` | Portefeuille |
| `wallet-add` | Ajout au portefeuille |
| `credit-card` | Carte bancaire |

### Navigation et actions

| Nom | Usage |
| --- | --- |
| `home` | Accueil |
| `home-euro` | Accueil ou bien financé |
| `home-eco` | Logement et transition écologique |
| `home-settings` | Travaux ou gestion du logement |
| `search` | Recherche |
| `external-link` | Ouverture externe |
| `logout` | Déconnexion ou sortie |
| `more-circle` | Autres actions |
| `more-vertical` | Menu d’options |
| `chevron-down` | Chevron et directions par rotation |
| `plus` | Ajout |
| `edit` | Modification |
| `edit-note` | Saisie ou signature d’un document |
| `download` | Téléchargement ou réception |
| `send` | Envoi |
| `send-double` | Envois ou destinataires multiples |
| `arrows-left-right` | Virements et échanges |
| `sync` | Synchronisation |
| `account-sync` | Synchronisation du profil |
| `selection-add` | Nouvelle sélection |
| `backspace` | Effacement |
| `check-circle` | Confirmation ou succès |

### Utilisateurs, communication et sécurité

| Nom | Usage |
| --- | --- |
| `user` | Profil |
| `user-add` | Ajout d’un utilisateur |
| `users` | Groupe ou compte partagé |
| `chat` | Messagerie et SoBot |
| `bell` | Notifications |
| `info` | Information |
| `eye` | Afficher une valeur |
| `eye-off` | Masquer une valeur |
| `fingerprint` | Biométrie |
| `shield` | Sécurité |
| `signature` | Signature |
| `settings` | Paramètres |
| `hand-check` | Validation accompagnée |
| `hand-wave` | Action gestuelle |

### Documents, services et objets

| Nom | Usage |
| --- | --- |
| `file` | Document générique |
| `folder` | Dossier |
| `calendar` | Calendrier et rendez-vous |
| `calendar-check` | Échéance confirmée |
| `roadblock` | Chantier |
| `qr-code` | QR code |
| `qr-code-scan` | Lecture de QR code |
| `phone` | Téléphone et contact |
| `phone-export` | Transfert depuis le mobile |
| `globe-cursor` | Service en ligne |
| `rocket` | Lancement |
| `shopping-cart` | Achat |
| `car` | Véhicule |
| `car-electric` | Véhicule électrique |
| `piggy-bank` | Épargne |
| `piggy-bank-coin` | Alimentation de l’épargne |
| `carbo` | Logo Carbo |
| `banxup` | Logo Banxup |
| `wero` | Logo officiel Wero |

## Écarts assumés dans les maquettes actuelles

## Icônes de tabbar — NewTabBar-SGIA.pdf

La planche complémentaire fournit dix tracés vectoriels, conservés dans `src/components/icons/tabbar/` et exposés par `TabbarIcon` : `home`, `transfers`, `cards`, `sg-ia`, `menu`, chacun en `outline` et `filled`. Ces icônes sont spécifiques à la navigation basse ; les 70 pictogrammes généraux de `AppIcon` restent inchangés.

```tsx
<TabbarIcon name="home" selected={activeTab === 'accueil'} />
```

Les tracés filaires héritent de `currentColor`. Les variantes sélectionnées utilisent les tokens noir, rouge marque et blanc du kit. L’icône Menu sélectionnée conserve les trois traits noir / rouge / noir de la planche. Voir [Libapp_Tabbar.md](./Libapp_Tabbar.md).

### Autres exceptions

La planche ne fournit pas tous les pictogrammes nécessaires. Les composants conservent donc provisoirement les icônes suivantes : horloge en 16 px (« Terminer plus tard »), triangle et cercle « ! » des alertes, coche simple de la case à cocher, moins du champ quantité, contact « HeartHandshake », étincelles hors tabbar, bouclier coché, aide SoBot hors tabbar, et signaux de la barre d’état iOS. L'horloge officielle (`clock`, « Duree_longue » dans la librairie) existe en 24 et 32 px, pas encore en 16. Les alertes de la librairie ne sont que des images en couleur : il manque un tracé. Elles ne doivent pas être remplacées par une icône officielle au sens différent.

## Tailles, marges et traits (règle DCX)

| Taille | Marge intérieure | Zone utile | Trait |
|---|---|---|---|
| 16 px | 1 px | 14 px | 1,2 px |
| 24 px | 1,5 px | 21 px | 1,5 px |
| 32 px | 2 px | 28 px | 1,8 px |
| 48 px | 3 px | 42 px | 2,1 px |
| 64 px | 4 px | 56 px | 2,4 px |

- Seules ces 5 tailles existent : `<AppIcon size={16 | 24 | 32 | 48 | 64}>`.
- Le pictogramme est centré et occupe 100 % de la zone utile en largeur ou en hauteur.
- Chaque taille a son propre fichier (`src/components/icons/svg/<taille>/`) avec l'épaisseur de trait de sa taille ; le dessin n'est jamais simplement mis à l'échelle.
- Sources : `src/components/icons/source/` ; régénération : `python scripts/generate-app-icons.py`.
- Tokens : `--icon-size-*`, `--icon-padding-*`, `--icon-stroke-*`.

## Planche SVG du 17 décembre 2026

L’original `src/assets/icons/Icons.svg` est conservé intact. `scripts/extract-app-icon-sheet.py` extrait les **731 groupes** en SVG individuels sous `src/components/icons/sheet/{taille}/`. `inventory.json` relie chaque fichier à son ID source, ses coordonnées, son nom et sa version. `scripts/icon-sheet-map.json` porte les noms identifiés visuellement.

Les **149 séries** comprennent les cinq tailles d’un dessin et plusieurs versions. `outline` conserve les tracés avec contours ; `flattened` conserve les mêmes dessins vectorisés en formes pleines, ce n’est pas un état sélectionné. `compact` et `compact-flattened` désignent les séries supplémentaires de la planche. Les chevrons gauche et droit compacts ne sont fournis qu’en 16 et 24 px, `users-add` compact uniquement en 16 px. La galerie indique une taille absente au lieu d’inventer un dessin.

```tsx
<AppIcon name="bell" size={24} />
<AppIcon name="bell" variant="flattened" size={32} />
<AppIcon name="chevron-right" variant="compact" size={16} />
<AppIcon name="users-add" variant="compact" size={16} />
```

Les formes, masques et découpes sont conservés, ainsi que les proportions et graisses déjà dessinées aux cinq tailles. Seul le noir des pictogrammes est relié à `currentColor`. Les logos Wero, Carbo et Banxup et les variantes de TabbarIcon ne sont pas remplacés par cette extraction. Le générateur historique reste réservé aux anciens fichiers ; ne pas l’utiliser pour redessiner cette planche.

La galerie `/icones` affiche les noms, les références de séries, les tailles disponibles et quatre choix de version. La recherche filtre les noms ; les références stables permettent de retrouver un dessin dans l’original.

## Flèches Wero fournies le 17 décembre 2026

Les originaux sont conservés intacts dans `src/assets/icons/wero-arrow-down.svg` et `wero-arrow-up.svg`. Utiliser `<AppIcon name="arrow-down" size={32} />` pour Demander et `<AppIcon name="arrow-up" size={32} />` pour Envoyer. Les dessins 17 × 20 px sont centrés dans une zone 32 × 32 sans redessin ni changement de graisse. Seul le remplissage est relié à `currentColor` : noir dans Demander, blanc dans Envoyer. Ces ajouts sont disponibles uniquement en 32 px / outline ; la galerie signale les autres tailles comme non fournies. Ne pas les passer au générateur historique.

## Références Avenir — Virements
Les dessins International, PEL, Suivi et Plafonds sont reconstitués d’après la capture du 17 décembre, sans SVG officiel fourni. Utiliser `AvenirIcon` (`international`, `pel`, `transfer-tracking`, `transfer-limit`), en 32 px uniquement. Ils sont séparés d’AppIcon et portent dans `/icones` la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ». Le proto Virements affiche les dessins sans annotations ni encadrements de diagnostic ; cela ne confirme pas les tuiles carrées comme composant officiel. Ne pas remplacer les icônes App ou le logo Wero original par ces reconstitutions.

## Chevron des tuiles — SVG fourni
`Chevron_right.svg` est conservé intact sous `src/assets/icons/`. Son tracé exact remplace le chevron droit de 16 px dans `AppIcon` pour les versions `outline` et `compact`. La galerie indique « Référence tuiles · 16 px » et affiche le gris de `--color-icon-secondary`. Le fichier adapté dans `supplied/16` ne change que le remplissage en `currentColor` ; le chemin et le viewBox restent identiques. Les autres tailles et directions restent celles de la planche historique.

## Pictogrammes Contact — SVG fourni
Six dessins sont extraits de `src/assets/icons/Reco.svg`, sans redessin : `contact-assistant`, `contact-message`, `contact-location`, `contact-adviser`, `contact-help`, `contact-complaint`. Le manifeste `src/components/icons/avenir/contact-extraction.json` indique les chemins et origines ; seule la couleur monochrome est reliée à currentColor. Utiliser AvenirIcon en 32 px. Le calendrier réutilise AppIcon calendar ; chat, user et edit-note ne reproduisent pas les silhouettes spécifiques de cette référence.
Les entrées Contact ont la provenance extracted-from-supplied-svg ; les quatre entrées Virements gardent reconstructed-from-reference. La galerie affiche « DS Avenir — à revoir pour aligner avec les nouveaux pictos », jamais le proto Contact.


## Pictogramme SG IA fourni

L’original `IA_-_Nouvelle_nav_24x24.svg` (dessin 32 × 32 malgré son nom) est conservé intact sous `src/assets/icons/`. Utiliser `<AppIcon name="sg-ia" size={32} />` : tracés et graisse d’origine, seule la couleur est reliée à `currentColor`. Disponible uniquement en 32 px / outline ; ne pas le passer au générateur historique ni remplacer les dessins de `TabbarIcon`.

## Pictogramme Prélèvements — SVG Avenir web fourni
Le dessin `direct-debit` vient du DS Avenir web ; l'original est conservé sans modification dans `src/assets/icons/Prelevements.svg` et seule sa couleur est reliée à currentColor. Utiliser `AvenirIcon name="direct-debit"` en 32 px (raccourci « Prélèv. » de Compte bancaire). Provenance `supplied-svg` ; la galerie affiche la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ».
