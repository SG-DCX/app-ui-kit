# Composant : Libapp_Tabs

## Rôle & Contexte d'usage
Onglets horizontaux pour basculer entre 2 à 4 rubriques d'un même écran (ex. « Opérations » / « À venir »). Un seul composant, deux variantes de couleur.

## Variantes (`color`)
* `neutral` — **Actuel, en production** : onglets bord à bord (sans marge latérale ni espace entre rubriques), libellés foncés en Montserrat 16 px (`--tabs-neutral-text-default`), trait actif foncé de 3 px (`--tabs-neutral-indicator-active`), hauteur 52 px. Aucun rouge.
* `black` *(défaut)* — **Prochain, bientôt développé** : fond clair, texte noir (`--tabs-black-text-default`), trait actif rouge marque (`--tabs-black-indicator-active`).
* `white` : fond rouge ou sombre, texte blanc (`--tabs-white-text-default`), trait actif blanc (`--tabs-white-indicator-active`).

## Comportement
* Pleine largeur de l'écran mobile, marge de **16 px** à gauche et à droite.
* L'espace se partage automatiquement à parts égales entre les rubriques : le trait actif a la largeur de sa rubrique (long à 2 rubriques, plus court à 4).
* Un espace de **16 px** (`--tabs-gap`) sépare toujours deux rubriques, pour que le trait actif ne touche jamais la rubrique voisine.
* **4 rubriques maximum.**
* Libellé actif SemiBold 16 px, inactifs Regular 16 px ; hauteur 42 px ; trait 2,5 px.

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
La version `neutral` est celle en production ; la version `black` à trait rouge est la prochaine version, pas encore développée : la signaler dans les maquettes (`StatusFrame status="next"`). Les règles de marge de 16 px et d'espace entre rubriques ne concernent que `black` et `white`.
