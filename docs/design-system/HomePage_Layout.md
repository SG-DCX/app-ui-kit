# Composition de la Home Page — en-tête et tuiles de notification

## Règle de composition

Sur la Home Page (`HP`), utiliser `Libapp_Header` avec `variant="home-tabs"`. Les tuiles de notification et les autres éléments de contenu doivent commencer **après la hauteur complète du header**, qui comprend la barre de statut iOS, les actions et `Libapp_Tabs`.

- Garder le header et les tuiles dans le flux normal de la page ; ne pas positionner les tuiles en `absolute` ou `fixed` par rapport au viewport.
- Ne pas appliquer de marge supérieure négative aux tuiles et ne pas les faire remonter dans le header.
- Laisser le layout réserver l’espace occupé par le header. Se baser sur sa hauteur réellement rendue, plutôt que sur une hauteur fixe qui pourrait devenir incorrecte si le header ou ses onglets changent.
- L’élévation (`z-index`) ne remplace pas l’espacement : elle ne doit pas servir à masquer un chevauchement de contenu.

## Exception : carte principale chevauchante

La carte principale de la Home Page peut chevaucher légèrement **le bord inférieur** du bandeau, comme indiqué dans la composition de l’Accueil Connecté. Cette exception est réservée à cette carte et ne s’applique pas aux tuiles de notification ni aux autres sections de contenu. Prévoir l’espace nécessaire après la carte chevauchante avant d’afficher les tuiles suivantes.

## Vérification

Vérifier la Home Page sur le viewport mobile de référence (`390px × 844px`) et sur des hauteurs d’écran différentes : aucune tuile de notification ne doit recouvrir les actions ou les onglets du header, y compris lorsque le contenu défile ou que la hauteur du header varie.
