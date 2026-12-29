# Composant : Libapp_ReviveHomeOffers

**Statut : Prochain — refonte de la famille Revive en cours.** Le dessin peut encore changer. Conserver ce statut au catalogue et dans les maquettes.

## Rôle
Mène aux offres : « Les offres du moment ». Deux versions dans le code, trois dessins dans la librairie Figma, un usage par version.

## Variantes
| `variant` | Librairie Figma | Usage | Dessin |
|---|---|---|---|
| `banner` (défaut) | 390, Default | Version par défaut, bandeau gris bord à bord | Fond `--reviveoffers-bg`, sans arrondi ni ombre, toute la largeur de l'écran, 76 px de haut minimum, texte à 16 px du bord gauche et bouton à 16 px du bord droit |
| `banner` sous 340 px | 320, Default | Petit écran, automatique | Même bandeau, bouton sous le texte ; le sous-titre reste affiché |
| `offer` | Offer | Version compacte, quand il faut gagner de la hauteur ; pas bord à bord, mais dans les marges de 16 px pour garder de l'espace autour | Carte blanche, arrondi 8 px, ombre `--shadow-elevated`, 56 px de haut minimum, cadeau 24 px, titre avec mots en rouge, chevron 16 px |

## Props
- `title` : 28 caractères max. `highlight` : mots du titre en rouge (`offer`).
- `subtitle` : 30 caractères max. `ctaLabel` : 12 caractères max. `onDismiss` : croix facultative (`banner`).
- `onAction` : appui sur le bouton (`banner`) ou sur toute la carte (`offer`).

## Tokens
Montserrat Bold 14/22, Source Sans Pro Regular 14/22. Bouton : `LibappButton` `primary` `sm` (120 × 36). Croix : `LibappButtonIcon` `Tertiary`. Pictogrammes officiels `gift` 24, `chevron-right` 16 et `close` 16.

## À faire
- Placer `banner` hors des conteneurs à marges, entre le carrousel et les comptes.
- Choisir `offer` quand la hauteur manque (56 px au lieu de 76) et la placer dans les marges, comme une tuile.

## À éviter
- Arrondir le bandeau ou lui donner une ombre.
- Ajouter une croix ou un bouton dans `offer` : toute la carte est cliquable.
- Empiler deux bannières promotionnelles.

```tsx
<LibappReviveHomeOffers onAction={openOffers} onDismiss={close} />
<LibappReviveHomeOffers variant="offer" onAction={openOffers} />
```
