# Composant : Libapp_Quickaccess

## Rôle & Contexte d'usage
Bouton d'accès rapide circulaire surmontant un libellé court, affiché en rangée horizontale sur la Home Page (`Mes raccourcis` : `RIB`, `Relevés`, `Budget`, `Bourse`, `Carbo`, `Banxup`) et sur l'écran `Compte bancaire`. Les actions `WERO` (`Demander`, `QR code`, `Envoyer`) ne sont pas des quickaccess : ce sont des `Libapp_ButtonIcon` en variante avec libellé, posés dans le `Libapp_Widget` (voir [Libapp_Widget.md](./Libapp_Widget.md)).

## Anatomie
1. **Pastille circulaire (`CircleButton`) :** Conteneur rond (`48px × 48px` ou `56px × 56px`) abritant l'icône (`QR_Code_Scan` / pictogramme métier).
2. **`Title` (TEXT) :** Libellé centré sous le cercle (`Envoyer`, `RIB`, `Budget`), espacé de `8px`.

## Propriétés & Variantes officielles
* **`Style` :**
  * `Secondary` : Fond teinté `#F1F1FA` (`--quickaccess-bg-default` → `Color/background/brand/light`) avec l'ombre relevée `--quickaccess-shadow`, icône noire/rouge.
  * `Tertiary` : Même fond teinté `#F1F1FA` (`--color-bg-brand-light`) et même ombre, icône noire/rouge.
* **`Size` :**
  * `56` : Cercle `56px`, dimensions globales `58px × 88px`, icône `32px × 32px`, texte `Text/SemiBold 16px`.
  * `48` : Cercle `48px`, dimensions globales `58px × 78px`, icône `24px × 24px`, texte `Caption/Semibold 14px` (`Source Sans Pro SemiBold 14px`).

## Dimensions & Tokens appliqués
* **Largeur du composant :** `58px`
* **Hauteur totale :** `88px` (`Size: 56`) ou `78px` (`Size: 48`)
* **Espacement cercle-texte :** `8px`
* **Icône :** `32px × 32px` (`Size: 56`) ou `24px × 24px` (`Size: 48`)
* **Typographie :** `Text/SemiBold 16px` (`Size: 56`) / `Caption/Semibold 14px` (`Size: 48`)
* **Couleurs :**
  * Fond pastille : `var(--quickaccess-bg-default)` (`#F1F1FA` / `Color/background/brand/light`)
  * Icône : `var(--quickaccess-icon-default)` (`#000000` ou `#E9041E`)
  * Texte : `var(--quickaccess-text-default)` (`#000000`)
* **Ombre de la pastille :** `var(--quickaccess-shadow)` → `var(--shadow-elevated)` (X 0, Y 2, Blur 4, Spread 0, noir 12 %)

## Règles d'usage (À faire / À éviter)
* **Zone « Mes raccourcis » de l'accueil :** fond blanc `--color-bg-surface` de bord à bord, titre et grille inclus ; le reste de la page conserve `--color-bg-default`. Ne pas confondre ce fond avec les pastilles teintées.
* **Pictogrammes de cette zone :** RIB `file-rib`, Relevés `file-euro` (euro seul), Budget `donut-chart`, Bourse `coins-trend`, Carbo `carbo-tree`, Banxup `users`. L’arbre est extrait du fichier fourni `App_Wero.svg`, conservé intact sous `src/assets/icons/`, puis décliné aux cinq tailles DCX. Les logos `carbo` et `banxup` restent disponibles pour les autres usages.
* **À faire :**
  * Utiliser un libellé d'un seul mot court (`RIB`, `Relevés`, `Budget`, `Envoyer`) tenant sur `58px` de large.
  * Aligner 3 à 4 `Libapp_Quickaccess` sur une même ligne.
  * Raccourcis de la Home : pastille sur fond `#F1F1FA` (`--quickaccess-bg-default`).
* **À éviter :**
  * Ne jamais mettre de libellé sur deux lignes sous l'icône.


## Mesures (règle DCX, une seule taille)
Rond 56 × 56 (`--quickaccess-size`), pictogramme AppIcon 32 × 32 (`--quickaccess-icon-size`), libellé Source Sans Pro SemiBold 16 px (`--quickaccess-label-font-size`) à 8 px sous le rond, sur une ligne, jamais tronqué. La taille 48 n'existe plus.
