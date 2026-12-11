# Composant : Libapp_Button

## Rôle & Contexte d'usage
Bouton d'action principal de l'application mobile Société Générale (DS App) permettant de déclencher une action primaire, secondaire ou tertiaire.

* **Écrans types identifiés :**
  * **En bas de formulaire / tunnel :** Empilement vertical, en `fill` (largeur disponible) ou `hug` (largeur du contenu) avec le bouton `Primary` rouge plein (`Continuer`, `Suivant`), suivi du `Secondary` contour noir (`Retour`) et du `Tertiary` rouge sans fond avec icône (`Abandonner ma simulation`, `Terminer plus tard`).
  * **Dans les cartes et en-têtes :** Variante compacte (`120x34` ou `Hugx24`) sur fond rouge (`J'en profite` en `Primary Alt` blanc/rouge) ou dans les modales.
* **Accessibilité (RGAA / WCAG) :** Zone tactile minimale de `24px` de hauteur (en particulier sur `Tertiary`), focus clavier visible (`3:1`), et icône obligatoire sur la variante `Tertiary` pour signifier l'interactivité sans fond ni bordure.

## Anatomie
1. **Conteneur pilule (`ButtonContainer`) :** Forme pilule intégrale (`border-radius: 9999px`) pour les variantes `Primary` et `Secondary`, ou zone cliquable transparente (`min-height: 24px`) pour `Tertiary`.
2. **Icône optionnelle (`IconLeft` / `IconRight`) :** Pictogramme `16px` à `20px` (obligatoire sur `Tertiary`, optionnel à gauche ou droite sur `Primary` et `Secondary`).
3. **Libellé (`Label`) :** Texte court en `Text/SemiBold 16px` (grandes tailles) ou `14px` (tailles compactes).

## Propriétés & Variantes officielles
* **`variant` :**
  * `primary` *(défaut)* : Fond rouge marque (`#E9041E`), texte blanc (`#FFFFFF`). Désactivé : fond `#F8B4BC`, texte blanc.
  * `primary-alt` : Fond blanc (`#FFFFFF`), texte rouge marque (`#E9041E`) — utilisé sur fond rouge (ex. écran `Jauge`).
  * `secondary` : Fond transparent/blanc, bordure noire (`#000000`), texte noir (`#000000`). Désactivé : bordure `rgba(0,0,0,0.4)`, texte `rgba(0,0,0,0.4)`.
  * `tertiary` : Sans fond ni bordure, texte rouge marque (`#E9041E`) + **icône obligatoire**. Désactivé : texte et icône `rgba(0,0,0,0.4)`.
* **`size` :**
  * `lg` (`240px × 48px`) : CTA principal pleine largeur standard en pied de page/modale.
  * `md` (`240px × 40px`) : Action secondaire empilée sous le CTA principal.
  * `sm` (`120px × 34px`) : Action intégrée dans une carte ou bannière.
  * `xs` (`Hug × 24px`) : Action tertiaire compacte / lien d'action avec icône.
* **`width` :** `standard` (défaut, conserve les tailles historiques), `fill` (100 % de la largeur disponible sans limite à 240 px), `hug` (largeur du contenu, limitée au parent). Indépendant de `size`, notamment pour `primary` et `secondary` sur mobile.
* **`iconPosition` :** `none` | `left` | `right` (forcé à `left` ou `right` sur `tertiary`).
* **`disabled` (boolean) :** Désactive l'interaction et applique les tokens `disabled`.

## Dimensions & Tokens appliqués
* **Rayon de bordure :** `9999px` (`--button-radius`)
* **Tailles officielles :** `240x48`, `240x40`, `120x34`, `Hugx24`
* **Typographie :** `Text/SemiBold 16px` (`lg`/`md`), `Text/SemiBold 14px` (`sm`/`xs`)
* **Couleurs :**
  * `primary` : fond `var(--button-primary-bg-default)` (`#E9041E`), disabled `var(--button-primary-bg-disabled)` (`#F8B4BC`), texte `var(--button-primary-text-default)` (`#FFFFFF`)
  * `primary-alt` : fond `var(--button-primary-alt-bg-default)` (`#FFFFFF`), texte `var(--button-primary-alt-text-default)` (`#E9041E`)
  * `secondary` : bordure `var(--button-secondary-border-default)` (`#000000`), texte `var(--button-secondary-text-default)` (`#000000`)
  * `tertiary` : texte `var(--button-tertiary-text-default)` (`#E9041E`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Conserver obligatoirement une icône sur `variant="tertiary"` (règle d'accessibilité RGAA du DS App).
  * Garantir une hauteur minimale de `24px` sur toutes les zones cliquables.
  * Hiérarchiser les actions empilées : `Primary` en haut, `Secondary` au milieu, `Tertiary` en bas.
* **À éviter :**
  * Ne jamais afficher un bouton `Tertiary` sous forme de texte seul sans icône.
  * Ne pas juxtaposer deux boutons `Primary` rouges côte à côte.


## Règle DCX
* Le texte des boutons est en **SemiBold (600)**, jamais en Bold. La police Source Sans (`--font-body`) doit être chargée avec la graisse 600 ; le token inclut `Source Sans 3` comme repli pour que le semi-bold réel s affiche.

## Accessibilité RAAM 1.1
- Jamais de bouton désactivé : la prop `disabled` est ignorée, le bouton reste actif et l'écran explique l'erreur après l'appui.

## Largeur et débordement
- Texte et icône toujours sur une seule ligne, icône non réductible.
- Libellé trop long : troncature visuelle avec points de suspension, sans modifier le nom complet annoncé au lecteur d'écran.
- `fill` respecte les marges de l'écran et remplit son parent ; ne pas ajouter de conteneur limité à 240 px si l'action doit prendre toute la largeur.
- `hug` suit le contenu et se limite à la largeur disponible. La hauteur reste celle de `size`.

```tsx
<LibappButton variant="primary" width="fill">Valider le virement</LibappButton>
<LibappButton variant="secondary" width="hug">Retour</LibappButton>
```
