# Composant : Libapp_Tabbar

## Rôle & Contexte d'usage
Barre de navigation principale ancrée en bas de l'écran (`bottom: 0`) permettant l'accès direct aux 5 rubriques racines de l'application mobile Société Générale (DS App).

* **Écrans avec Tabbar :** Écrans principaux et parcours intégrés (`Accueil`, `Virements`, `Cartes`, `SG IA` ou `Contact`, `Menu` ou `Autres`), notamment la Home Page (`HP`), le détail de compte (`Compte bancaire`), les sous-menus (`Menu`, `Profil`) et les écrans du `Simulateur de financement`.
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
  * `authenticated` (défaut) : `Accueil`, `Virements`, `Cartes`, `SG IA`, `Menu` (identifiant `sobot` conservé pour la compatibilité des écrans)
  * `simulator` : `Accueil`, `Virements`, `Cartes`, `Contact`, `Autres`
* **`activeTab` (État sélectionné) :** Identifiant de l'onglet actif (`accueil` | `virements` | `cartes` | `sobot` | `menu` | `contact` | `autres`). Un seul onglet est actif à la fois.
* **`badge` (Optionnel par item) :** Booléen : simple pastille rouge (point), jamais de chiffre, affichée sur l'icône d'un onglet (ex. notification `SoBot` ou `Menu`). Le lecteur d'écran ajoute « nouveauté » au nom de l'onglet.

## Dimensions & Tokens appliqués
* **Largeur :** `390px` (100% du viewport mobile).
* **Hauteur :** `56px` (zone utile) + `28px` à `34px` de Safe Area iOS (`~84px` total `[À confirmer selon export Figma précis]`).
* **Grille interne :** 5 colonnes égales (`grid-cols-5`), espacement vertical icône-libellé de `4px`.
* **Taille d'icône :** `24px × 24px`, tracés officiels de `NewTabBar-SGIA.pdf` via `TabbarIcon`, `viewBox="0 0 32 32"`. Filaires par défaut, pleines en noir avec accent rouge à la sélection. Menu sélectionné : trois traits noir / rouge / noir, conformément au document.
* **Typographie du libellé :** Caption 14/20 (`--tabbar-label-*`), Regular inactif, SemiBold actif.
* **Couleurs :**
  * Fond : `var(--tabbar-bg-default)` (`#FFFFFF`)
  * Bordure haute : `var(--tabbar-border-top)` (`#F4F5F6`)
  * État inactif : `var(--tabbar-item-icon-default)` & `var(--tabbar-item-text-default)` (gris secondaire)
  * État actif : corps de l'icône `--color-icon-primary`, accent `--tabbar-item-icon-active`, détails inversés `--color-icon-inverse` ; libellé `--tabbar-item-text-active` (noir, SemiBold).
  * Pastille badge : `var(--tabbar-badge-bg)` (`#E9041E`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours fixer le composant en bas du viewport (`position: fixed` ou `sticky` dans le shell mobile `390px`) et réserver un `padding-bottom` suffisant sur le conteneur défilant de la page pour éviter de masquer le dernier élément.
  * Utiliser les libellés de la planche (`Accueil`, `Virements`, `Cartes`, `SG IA`, `Menu`).
  * Basculer vers le tracé plein officiel lorsque l'onglet est sélectionné ; ne pas remplir artificiellement le tracé filaire ni recolorer toute l'icône en rouge.
  * Contact a une version pleine (`contact-filled` : téléphone noir, bouton rouge ; dessinée pour le kit, à valider par DCX). Autres garde l'icône de la bibliothèque App dans les deux états.
* **À éviter :**
  * Ne jamais afficher plus ou moins de 5 onglets dans `Libapp_Tabbar`.
  * Ne jamais afficher `Libapp_Tabbar` dans un tunnel d'acquisition bloquant (`Ouverture de compte`) ou par-dessus une modale plein écran.
  * Ne pas tronquer les libellés avec des points de suspension (`...`).


## Harmonisation des variantes filaires
Référence visuelle : `NewTabBar-SGIA-2.pdf`. La maison (corps) et les flèches de Virements avaient des contours plus épais que Cartes, SG IA et Menu. Leurs tracés vectoriels sont affinés à une épaisseur optique commune de 1,5 unité dans le viewBox 32, en conservant les silhouettes officielles. Le toit de la maison, les trois autres variantes filaires et toutes les variantes pleines restent inchangés. Ne pas ajouter de stroke autour des contours déjà vectorisés.

## État « conversation en cours » (SG IA)
Quand une conversation avec SG IA a été lancée puis refermée mais reste ouverte, la bulle officielle (SVG 19 × 13 px, pointe en bas à gauche) rouge avec trois points blancs s'affiche en haut à droite du pictogramme SG IA (prop `assistantConversation`, tokens `--tabbar-conversation-badge-*`). Elle rappelle la conversation non terminée. Elle ne contient jamais de chiffre ni de texte et ne remplace pas la pastille simple. Le lecteur d'écran annonce « SG IA, conversation en cours ».

## Barres système et proportions (règle DCX)
- La tab bar intègre toujours `LibappHomeIndicator` (zone 34 px, barre 134 × 5 px) : la ligne de flottaison en dépend.
- Rangée d'onglets 56 px (10 px au-dessus des pictos), pastille 12 px en haut à droite du picto, pictogrammes 24 px, libellés 14 px / 20 px (`--tabbar-label-*`), Regular gris inactif, SemiBold foncé actif.
