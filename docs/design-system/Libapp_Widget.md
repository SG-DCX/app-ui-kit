# Composant : Libapp_Widget

Fichier : `src/components/ui/LibappWidget.tsx` — source DCX : fiche Figma `Libapp_Widget` (18 variantes).

## Rôle
Bloc de section de l'accueil : un titre `Libapp_Title` H2 (avec points `⋮` 16×16) suivi d'une carte blanche qui regroupe le contenu d'un univers (compte, épargne, crédit, service, cashback, paiement mobile). À utiliser pour chaque section de la Home au lieu d'un titre + `Libapp_Tile` posés séparément.

## Propriété `type` (variantes)
| `type` | Titre de section (exemple) | Contenu de la carte |
| --- | --- | --- |
| `Epargne` | Mon épargne | Ligne compte : libellé, N° masqué, montant vert |
| `Compte` | Mes comptes courants | Ligne compte + cartes bancaires rattachées en dessous, séparées par un filet. Débit différé : tag et montant ; débit immédiat : tag « Débit immédiat » et chevron à droite sans montant |
| `Credit` | Crédit | Ligne crédit : libellé, N°, chevron |
| `Assurance` | Assurance | Tuile service : visuel 49×49, « Nos solutions », « Pour vous protéger au quotidien », chevron |
| `Carbo` | Ecologie | « Mon empreinte Carbone » / « Connaître sa consommation » |
| `Bourse` | Bourse | « Mes investissements » / « Suivez leur évolution en temps réel » |
| `Banxup` | Compte enfant | « Banxup, la carte des ados » / « Pilotée par les parents » |
| `Synoe` | Gestion conseil | « Synoé » / « Conseil en arbitrage » |
| `Mandats` | Gestion déléguée | « Nos mandats » / « Expertise et accompagnement » |
| `Patrimoine` | Patrimoine | « Mon patrimoine » / « Tableau de bord financier et patrimonial » |
| `Cashback` | Cashback | Logo, « Cagnotte » + montant vert, « Remboursements en attente » + montant, bouton primaire « Encaisser ma cagnotte » |
| `Wero` | Paiement mobile | Carré jaune 49×49 contenant le logo officiel, « Accéder au service », chevron gris, filet, trois boutons icônes avec libellés Demander, QR code, Envoyer (primaire rouge). Carte blanche ombrée sans contour extérieur. |

## Props
`type`, `title`, `onDotsClick`, `account { label, number, amount?, onClick? }`, `cards[] { label, number, amount?, variant?, tag?, cardType?, visual?, onClick? }`, `service { label, description?, visual?, onClick? }`, `cashback { logo?, amount, pending, ctaLabel?, onCta? }`, `actions[] { label, icon, primary?, onClick? }` (`label` = libellé affiché sous la pastille et nom accessible du bouton), `className`. `cardType` sélectionne l'une des sept illustrations officielles : voir [Cartes.md](./Cartes.md). Sans type, Visa ; `visual` reste prioritaire si fourni.

Pour une carte rattachée, `variant="deferred"` est la valeur par défaut : fournir `amount` et généralement `tag="Débit différé"`. Avec `variant="immediate"`, ne pas fournir `amount` : le composant affiche automatiquement le tag « Débit immédiat » (surchargeable par `tag`) et un chevron de 16 px à droite. `onClick` rend alors la ligne navigable et accessible au clavier.

## Mesures
* Section : 358–390 px de large ; titre 24 px de haut ; ligne de tuile ~81 px ; visuel 49×49 ; chevron 16×16.
* Toutes les lignes avec chevron utilisent le dessin droit fourni : `AppIcon name="chevron-right" variant="compact" size={16}`, sans rotation ni réduction CSS d’un dessin de 24 px ; comptes, crédits, cartes à débit immédiat et services, Wero inclus.
* Hauteurs de référence : Épargne 108 px, Paiement mobile (sans actions) 113 px, Crédit 113–170 px, Compte avec carte 261 px.
* Cashback : bouton primaire `size="lg"` (248 × 48) centré, pictogramme 16 px fourni par la prop `icon` avec `iconPosition="right"` — le libellé et l'icône sont toujours sur la même ligne, jamais l'icône dans le libellé.
* Wero : rangée de boutons icônes `Libapp_ButtonIcon` en variante `label` (pastille 56 × 56, pictogramme 32 × 32, libellé SemiBold 16 px à 8 px sous la pastille), répartis en trois colonnes égales. Demander et QR code : cercle blanc ombré ; Envoyer : cercle rouge, pictogramme blanc. Carte radius 8 px sans contour ; ligne de service avec 8 px de retrait vertical, 16 px horizontal et 24 px entre visuel et texte.
* Dessins attendus : flèche simple descendante, QR avec repères de scan (`qr-code-scan`), flèche simple montante. Ne pas remplacer les flèches par un téléchargement avec bac ou un avion. Le logo officiel Wero est fourni par défaut via `AppIcon name="wero" size={48}` ; `service.visual` permet une surcharge explicite. Les flèches fournies sont `AppIcon name="arrow-down" size={32}` (Demander) et `AppIcon name="arrow-up" size={32}` (Envoyer). Leurs tracés 17 × 20 px sont centrés sans agrandissement dans la zone 32 px ; la couleur vient du bouton (noir ou blanc).

## Typographie
* Libellé : Montserrat Bold 14 px, `--widget-label-text` (#000000).
* Montant : Montserrat SemiBold 16 px, `--widget-amount-text` (#29873D, `Color/text/status/success`). Montants débiteurs des cartes en noir.
* N° / description : Source Sans Pro Regular 14 px, `--widget-number-text`.
* Libellés d'actions et de boutons : SemiBold (jamais Bold).

## Tokens (`src/tokens.css`, `component.widget` dans `src/tokens.w3c.json`)
`--widget-gap`, `--widget-padding` (16px), `--widget-radius` (12px), `--widget-bg` (blanc), `--widget-border`, `--widget-divider`, `--widget-label-text`, `--widget-number-text`, `--widget-amount-text`, `--widget-chevron`, `--widget-visual-bg`, `--widget-focus-ring`. Les anciens tokens `--widget-card-visual-from` / `-to` restent pour compatibilité, mais ne sont plus utilisés : les cartes sont des images officielles.

## Accessibilité
`<section aria-label={title}>` ; lignes cliquables rendues en `<button>` avec focus visible ; visuels décoratifs `aria-hidden` ; chaque action Wero est un bouton icône dont le libellé visible sert de nom accessible.

## Exemple
```tsx
<LibappWidget type="Compte" title="Mes comptes courants" onDotsClick={openMenu}
  account={{ label: "Nom du compte", number: "N° ****5643", amount: "xxx,xx €" }}
  cards={[{ label: "CB Visa Premier", cardType: "Visa Premier", number: "N° ****9843", amount: "- xxx,xx €", tag: "Débit différé" }]} />
```

Carte à débit immédiat :
```tsx
<LibappWidget type="Compte" title="Mes comptes courants"
  account={{ label: "Compte Commun", number: "N° ****5643", amount: "1 895,98 €" }}
  cards={[{ label: "CB Visa", cardType: "Visa", number: "N° ****9843", variant: "immediate", onClick: openCard }]} />
```

## Points non documentés dans la fiche (choix par défaut, à confirmer)
Couleur du filet (gris clair), fond du visuel de service (#F1F1FA). Le visuel CB est désormais issu de `Cartes_1.pdf`, sans dégradé de remplacement.

## Chevron droit fourni
Le fichier `src/assets/icons/Chevron_right.svg` est la référence des tuiles : tracé plein inchangé, zone 16 × 16 px, gris du token `--color-icon-secondary`. `AppIcon name="chevron-right" size={16}` et les appels existants `variant="compact"` affichent ce même SVG. Les dessins historiques des autres tailles sont conservés, sans agrandir le nouveau tracé.
