# Composant : Libapp_Tabs

## Rôle & Contexte d'usage
Onglets horizontaux pour basculer entre 2 à 4 rubriques d'un même écran (ex. « Opérations » / « À venir »). Un seul composant, deux variantes de couleur.

## Variantes (`color`)
* `black` *(défaut)* : version des pages, fond clair, texte noir (`--tabs-black-text-default`), trait actif rouge marque (`--tabs-black-indicator-active`).
* `white` : réservée à l'en-tête rouge (`LibappHeader` `home-tabs`), fond rouge, texte blanc (`--tabs-white-text-default`), trait actif blanc (`--tabs-white-indicator-active`).

## Comportement
* Pleine largeur de l'écran mobile, marge de **16 px** à gauche et à droite.
* L'espace se partage automatiquement à parts égales entre les rubriques : le trait actif a la largeur de sa rubrique (long à 2 rubriques, plus court à 4).
* Un espace de **16 px** (`--tabs-gap`) sépare toujours deux rubriques, pour que le trait actif ne touche jamais la rubrique voisine.
* **4 rubriques maximum.**
* Source Sans Pro 16/24 comme le reste du kit : libellé actif SemiBold, inactifs Regular ; hauteur 42 px ; trait 2 px, sans arrondi.

## Usage
```tsx
<LibappTabs color="black" tabs={[{ id: "op", label: "Opérations" }, { id: "av", label: "À venir" }]} activeTab={tab} onTabChange={setTab} />
```

* Le composant n'a pas de fond : il se pose sur le fond de l'écran (blanc, rouge ou autre), qui continue au-dessus et en dessous sans être coupé au niveau des onglets.

## À éviter
* Placer le composant dans un conteneur qui ajoute déjà une marge latérale (les 16 px sont intégrés).
* `color="white"` sur un fond clair.
* Plus de 4 rubriques, ou des largeurs fixes par onglet.

## Statuts
`black` est la version de référence. La version `neutral` (trait noir, Montserrat) n'existe plus.
