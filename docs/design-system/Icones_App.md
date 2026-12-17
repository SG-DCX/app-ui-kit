# Bibliothèque d’icônes App

## Source et périmètre

### Logo Wero officiel
Le fichier `LogoWero_-_Maj_4_Juillet.svg` est conservé intact sous `src/assets/logos/`. `AppIcon name="wero"` le propose aux cinq tailles du kit, avec proportions, couleurs et dégradés de marque préservés. Ce logo plein ne reçoit pas de modification de graisse. Régénération ciblée : `python3 scripts/generate-app-icons.py --only wero`. La bibliothèque compte désormais 73 entrées, dont les 70 pictogrammes d’origine et les ajouts.

### Ajout fourni le 16 décembre 2026 : arbre Carbo
`carbo-tree` provient du fichier utilisateur `App_Wero.svg` (le dessin est un arbre, pas le logo Wero). L’original est conservé sans modification dans `src/assets/icons/App_Wero.svg`. Les deux tracés de l’arbre sont isolés de la pastille et de son filtre, fournis par le composant Quickaccess. Le générateur ajuste leur graisse depuis le trait source de 2 px vers les traits DCX 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px et centre le dessin dans les cinq zones utiles. Régénération ciblée : `python3 scripts/generate-app-icons.py --only carbo-tree`. Le logo `carbo` n’est pas remplacé.

Les **70 pictogrammes** de cette bibliothèque sont extraits en vectoriel de la planche officielle `icones_app.pdf` (export Figma du 8 décembre 2026). Les tracés d’origine sont conservés dans `src/components/icons/svg/`. Le composant d’accès est `src/components/icons/AppIcon.tsx` et la galerie visible dans le projet est `/icones`.

Cette bibliothèque est un **primitive du kit** : elle ne modifie pas le nombre de 32 composants LibApp documentés.

## Utilisation obligatoire

Dans les maquettes et les composants du kit, utiliser `AppIcon` dès qu’un pictogramme officiel correspond au besoin. Ne pas recréer ou substituer un pictogramme Lucide lorsque l’icône existe dans cette bibliothèque.

```tsx
import { AppIcon } from "@/components/icons/AppIcon";

<AppIcon name="file-rib" size={24} />
<AppIcon name="chevron-down" className="-rotate-90" />
<AppIcon name="info" label="Information" />
```

* `name` est strictement limité aux noms recensés ci-dessous.
* `size` vaut `24` par défaut. Les tailles courantes sont `16`, `18`, `20`, `24`, `32`, `34` et `48` selon le composant hôte.
* Le `viewBox` est normalisé à `64 × 64` ; les tracés ne doivent pas être modifiés.
* Les pictogrammes monochromes utilisent `currentColor` et héritent des tokens de couleur du composant hôte.
* Les logos `carbo` et `banxup` conservent leurs couleurs de marque d’origine.
* Sans `label`, l’icône est décorative et masquée aux technologies d’assistance. Avec `label`, elle expose ce nom accessible.
* Le seul chevron fourni est `chevron-down`. Les rotations CSS `90deg`, `-90deg` et `180deg` sont autorisées pour les directions gauche, droite et haut.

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

La planche ne fournit pas tous les pictogrammes nécessaires. Les composants conservent donc provisoirement les icônes suivantes : horloge « Terminer plus tard », cadeau des offres, contact « HeartHandshake », croix de fermeture, alertes, coche simple, moins, étincelles hors tabbar, bouclier coché, aide SoBot hors tabbar, image et signaux de la barre d’état iOS. Elles ne doivent pas être remplacées par une icône officielle au sens différent.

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
