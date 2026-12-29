# Composition de la Home Page — en-tête et tuiles de notification

## Règle de composition

Sur la Home Page (`HP`), utiliser `Libapp_Header` avec `variant="home-tabs"`. Les tuiles de notification et les autres éléments de contenu doivent commencer **après la hauteur complète du header**, qui comprend la barre de statut iOS, les actions et `Libapp_Tabs`.

- **Espacement obligatoire : la première carte (et toute tuile de notification) commence à `16px` sous le bas du header** (`mt-4`). Aucune superposition avec le bandeau rouge.
- Garder le header et les tuiles dans le flux normal de la page ; ne pas positionner les tuiles en `absolute` ou `fixed` par rapport au viewport.
- Le header `home-tabs` est `sticky` : au scroll vers le bas, seule sa rangée d’actions se replie progressivement ; la barre de statut et les quatre rubriques restent visibles. Au scroll vers le haut, les actions se redéploient avec la même transition.
- Ne pas appliquer de marge supérieure négative aux tuiles et ne pas les faire remonter dans le header.
- Laisser le layout réserver l’espace occupé par le header. Se baser sur sa hauteur réellement rendue, plutôt que sur une hauteur fixe qui pourrait devenir incorrecte si le header ou ses onglets changent.
- L’élévation (`z-index`) ne remplace pas l’espacement : elle ne doit pas servir à masquer un chevauchement de contenu.

## Carrousel de notifications

Les notifications situées en haut de l'accueil sont des `Libapp_ReviveHome`, pas des tuiles de compte ni des `Libapp_ReviveHomeOffers`.

- Chaque notification utilise le modèle unique d’alerting de `Libapp_ReviveHome`, avec son contenu textuel et son pictogramme, conformément à la fiche du composant.
- Plusieurs notifications sont présentées dans un même carrousel horizontal avec `scroll-snap` : chaque tuile mesure `316px` de large, ce qui laisse apparaître un extrait de la suivante, et peut être atteinte par balayage (*swipe*).
- Mélanger les alertings et les bannières `LibappRevive` dans cette même zone (5 tuiles maximum), sans pastilles de pagination. Toutes les cartes ont la même hauteur : 136 px au minimum, plus si l'une d'elles grandit. Le cadre Prochain des alertings utilise `StatusFrame layout="outline"` sans retrait ni bordure dans le flux : largeur et hauteur restent 316 × 136 px.
- Chaque notification possède son bouton de fermeture avec un nom accessible explicite. Fermer une tuile la retire du carrousel sans supprimer les autres.
- Lorsque toutes les tuiles sont fermées, retirer le carrousel ; le contenu suivant remonte alors à `16px` sous le header.

## Pas d'exception

## Zone de raccourcis

Le titre « Mes raccourcis » et sa grille sont dans une bande blanche de bord à bord (`--color-bg-surface`), avec 16 px de marges intérieures. Les zones voisines gardent le fond clair `--color-bg-default`. Les six pastilles restent teintées et ombrées selon `Libapp_Quickaccess.md`. Utiliser le document euro seul pour Relevés, `carbo-tree` pour l’arbre Carbo et les personnes filaires pour Banxup.

Aucune carte, y compris la carte principale du compte, ne chevauche le header : toutes commencent à `16px` sous son bord inférieur.

## Vérification

Vérifier la Home Page sur le viewport mobile de référence (`390px × 844px`) et sur des hauteurs d’écran différentes : aucune tuile de notification ne doit recouvrir les actions ou les onglets du header, y compris lorsque le contenu défile ou que la hauteur du header varie. Faire défiler vers le bas puis vers le haut : la hauteur change sans saut, les rubriques restent utilisables et les actions repliées ne restent pas accessibles au clavier.
