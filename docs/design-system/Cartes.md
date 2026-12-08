# Illustrations des cartes bancaires

Source officielle DCX : `Cartes_1.pdf`. Les sept images sont conservées sans recoloration ni reconstitution ; les pointeurs CDN sont dans `src/assets/cards/`.

| `cardType` | Illustration |
| --- | --- |
| `Visa` | `visa.jpg.asset.json` |
| `Visa Evolution` | `visa-evolution.jpg.asset.json` |
| `Visa Premier` | `visa-premier.jpg.asset.json` |
| `Visa Infinite` | `visa-infinite.jpg.asset.json` |
| `Mastercard` | `mastercard.jpg.asset.json` |
| `Gold Mastercard` | `gold-mastercard.jpg.asset.json` |
| `Service Eclair CIRRUS` | `service-eclair-cirrus.jpg.asset.json` |

## Usage
Le catalogue `src/assets/cards/catalog.ts` exporte `CardType`, `cardIllustrations` et `getCardIllustration(type)` ; utiliser `.url` pour l'image.

* `LibappWidget` : renseigner `cards[].cardType`. La vignette est contenue dans 40×26 px, sans recadrage ; le numéro et le tag restent à côté. `visual` reste disponible pour un visuel spécifique fourni. Sans type, le défaut est `Visa`.
* `LibappCBDetail` : renseigner `cardType` pour les sept modèles ; le réseau seul ne distingue pas les gammes. Pour compatibilité, sans type, `network="Mastercard"` donne Mastercard, sinon Visa. L’image reste intacte dans 286×176 px ; le numéro masqué et le titulaire sont affichés en dessous pour ne pas masquer les marques.
* L’accueil utilise `Visa Premier`, en cohérence avec la carte dorée de la maquette ; le compte de démonstration n’ayant pas de gamme connue, ce choix reste illustratif.
* Ne pas substituer un dégradé, une icône ou un dessin à l’illustration du type connu. Ne pas utiliser l’image d’une autre gamme.

Les fichiers Mastercard et Gold Mastercard fournis font 233×147 px : adaptés aux vignettes, ils peuvent être moins nets dans le détail agrandi.