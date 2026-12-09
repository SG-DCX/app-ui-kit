# Composition de la Home Page — en-tête et tuiles de notification

## Règle de composition

Sur la Home Page (`HP`), utiliser `Libapp_Header` avec `variant="home-tabs"`. Les tuiles de notification et les autres éléments de contenu doivent commencer **après la hauteur complète du header**, qui comprend la barre de statut iOS, les actions et `Libapp_Tabs`.

- **Espacement obligatoire : la première carte (et toute tuile de notification) commence à `16px` sous le bas du header** (`mt-4`). Aucune superposition avec le bandeau rouge.
- Garder le header et les tuiles dans le flux normal de la page ; ne pas positionner les tuiles en `absolute` ou `fixed` par rapport au viewport.
- Ne pas appliquer de marge supérieure négative aux tuiles et ne pas les faire remonter dans le header.
- Laisser le layout réserver l’espace occupé par le header. Se baser sur sa hauteur réellement rendue, plutôt que sur une hauteur fixe qui pourrait devenir incorrecte si le header ou ses onglets changent.
- L’élévation (`z-index`) ne remplace pas l’espacement : elle ne doit pas servir à masquer un chevauchement de contenu.

## Carrousel de notifications

Les notifications situées en haut de l'accueil sont des `Libapp_ReviveHome`, pas des tuiles de compte ni des `Libapp_ReviveHomeOffers`.

- Chaque notification utilise la variante compacte sans image de `Libapp_ReviveHome`, avec son contenu textuel et son pictogramme, conformément à la fiche du composant.
- Plusieurs notifications sont présentées dans un même carrousel horizontal avec `scroll-snap` : chaque tuile mesure `300px` de large, ce qui laisse apparaître un extrait de la suivante, et peut être atteinte par balayage (*swipe*).
- Synchroniser la position affichée avec `Libapp_Carousseldot` ; chaque point permet aussi d'afficher directement une notification.
- Chaque notification possède son bouton de fermeture avec un nom accessible explicite. Fermer une tuile la retire du carrousel sans supprimer les autres.
- Lorsque toutes les notifications sont fermées, retirer le carrousel et sa pagination ; le contenu suivant remonte alors à `16px` sous le header.

## Pas d'exception

Aucune carte, y compris la carte principale du compte, ne chevauche le header : toutes commencent à `16px` sous son bord inférieur.

## Vérification

Vérifier la Home Page sur le viewport mobile de référence (`390px × 844px`) et sur des hauteurs d’écran différentes : aucune tuile de notification ne doit recouvrir les actions ou les onglets du header, y compris lorsque le contenu défile ou que la hauteur du header varie.
