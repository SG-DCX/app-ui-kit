# Composant : Libapp_Revive
**Statut : Prochain — refonte de la famille Revive en cours, le dessin peut encore changer.** Toutes les variantes et placements de cette bannière publicitaire sont prévus pour plus tard, comme ReviveHome et ReviveHomeOffers. Le catalogue les classe dans Prochains ; les maquettes les signalent sans modifier leurs dimensions.

Bannière publicitaire ciblée selon le profil (source : guide « Règles Revive »). Différente des notifications `LibappReviveHome`.

## Variantes
| Variante | Visuel | Tag | Titre | Sous-titre | Mention | Bouton |
|---|---|---|---|---|---|---|
| A | oui | non | oui | facultatif | non | facultatif |
| B | oui | oui | oui | facultatif | non | non |
| C | non | facultatif | oui | non | facultatif | non |

Titre obligatoire ; une partie (`highlight`) peut être en rouge en reprenant des mots du titre. Avec un tag ou une mention légale : jamais de bouton.

## Formats (`placement`)
- `accueil` : 316 px de large, 136 px de haut au minimum, dans le carrousel ; visuel 87 px de large (fichier 261 × 414, sans texte) ; croix.
- `connexion` : pleine largeur entre 16 px de marge, 136 px de haut au minimum, sans croix, sous « Bienvenue ».
- `carte` : pleine largeur et 136 px de haut au minimum, avec croix, sous la carte, avant le bloc d'activation.

## Typographie
Tag Source Sans Pro SemiBold 14/22 · Titre Montserrat Bold 14/22 · Sous-titre et mention Regular 14/22 · Bouton : `LibappButton` `tertiary` avec chevron à droite. Marges 16 px, arrondi 8 px comme les tuiles, croix : `LibappButtonIcon` `Tertiary` (32 × 32, pictogramme 16 px), ombre `--shadow-elevated`.

## Caractères max
Tag 20 (avec visuel) / 30 (sans) · Titre 45 avec sous-titre, 65 sans, 38 sans visuel · Sous-titre 30 · Mention 85 · Bouton 12. Vérifiés par `validateRevive` (`src/lib/revive-rules.ts`).

## Espaces insécables
Automatiques avant ! ? : ; % € » et après « (`formatFrenchSpacing`).

## Carrousel d'accueil
Notifications et Revive mélangées, 5 tuiles max (`capCarouselTiles`), la suivante dépasse à droite, chaque tuile se ferme définitivement.

## Exemple
```tsx
<LibappRevive visualSrc={visuel} title="Bénéficiez de -25% HT sur votre cotisation" highlight="Bénéficiez de -25%" subtitle="Du 01/02 au 28/02 2025 inclus" cta="Découvrir" onAction={go} onDismiss={close} />
```

## À éviter
Bouton avec tag ou mention ; texte dans l'image ; plus de 5 tuiles ; titre tronqué par un texte trop long.
