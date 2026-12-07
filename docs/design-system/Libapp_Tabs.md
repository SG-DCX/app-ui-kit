# Composant : Libapp_Tabs

## Rôle & Contexte d'usage
Barre de navigation secondaire par onglets horizontaux permettant de basculer entre plusieurs vues ou rubriques au sein d'un même contexte.

* **Variante `HomePage` (`color="white"`) :** Intégrée directement dans la partie basse de `Libapp_Header` (variante `home-tabs`) sur fond rouge marque (`#E9041E`). Permet de naviguer entre les 4 univers principaux de l'application (`Comptes`, `Emprunter`, `Epargner`, `Assurer`).
* **Variante `Détails de compte` (`color="black"`) :** Utilisée sur fond clair (`--color-bg-surface` ou `--color-bg-default`) dans l'écran de détail d'un compte (`Compte bancaire`) pour basculer entre 2 vues (`Solde indicatif` et `Solde à venir`).

## Anatomie
Le composant est constitué d'un conteneur horizontal regroupant des instances imbriquées du sous-composant `Tab_base` :
1. **`Tab_base` (INSTANCE) × 4 ou × 2 :**
   * **`Title` (TEXT) :** Libellé de l'onglet (`Text/Semibold 16px`), centré horizontalement et verticalement.
   * **Indicateur actif (`Underline`) :** Trait horizontal inférieur présent uniquement sur l'onglet sélectionné (blanc sur `color="white"`, rouge marque `#E9041E` sur `color="black"`).

## Propriétés & Variantes officielles
* **`Type` (Variant) :**
  * `HomePage` *(défaut)* : Affiche **4 instances** de `Tab_base` (`Comptes`, `Emprunter`, `Epargner`, `Assurer`).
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

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Associer `Type="HomePage"` avec `color="white"` lorsqu'il est imbriqué dans `Libapp_Header` sur fond rouge.
  * Associer `Type="Détails de compte"` avec `color="black"` sur fond blanc (`--color-bg-surface`) ou gris clair (`--color-bg-default`).
  * Conserver des libellés courts tenant sur une seule ligne sans retour à la ligne (`77px` de large par onglet en mode 4 onglets).
* **À éviter :**
  * Ne jamais utiliser `color="white"` sur un fond blanc ou clair.
  * Ne pas ajouter plus de 4 onglets dans ce composant (au-delà, privilégier un carrousel de chips/filtres défilant).
  * Ne pas imbriquer `Libapp_Tabs` dans `Libapp_Tabbar`.

