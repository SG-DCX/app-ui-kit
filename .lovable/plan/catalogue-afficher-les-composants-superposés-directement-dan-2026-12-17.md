# Catalogue : afficher les composants superposés directement dans la page

## Objectif

Dans `/composants`, quatre sections ne montrent aujourd'hui qu'un bouton : le composant n'apparaît qu'après un clic, par-dessus toute la page. Il s'agit de **Toaster**, **Modal**, **AppTour** et **Drawer**. Chacune affichera désormais le composant directement, dans un cadre mobile, avec un bouton pour rejouer son comportement.

La visite ciblée des Tooltips garde son fonctionnement actuel : elle est déjà affichée dans un cadre mobile avec son bouton.

## Ce qui change pour le designer

- **Toaster** : trois cas visibles côte à côte (info, success, danger), chacun dans son cadre, message posé en bas comme dans l'app.
- **Modal** : la fenêtre est visible dans son cadre, avec son voile.
- **AppTour** : l'écran de visite guidée est visible dans son cadre.
- **Drawer** : le panneau bas est visible ouvert dans son cadre, avec son voile et le home indicator.
- Sous chaque cadre, un bouton **« Rejouer »** :
  - Toaster : le message disparaît, réapparaît, se ferme tout seul après 5 secondes comme dans l'app, puis reste affiché dans le catalogue ;
  - Modal, AppTour, Drawer : le composant se ferme puis se rouvre.
- Les croix et boutons internes (Fermer, Valider, Annuler, Commencer, Plus tard) ferment réellement le composant dans son cadre ; « Rejouer » le fait revenir.
- Plus aucun de ces composants ne recouvre la page entière du catalogue.

## Détails techniques

- Modifications limitées à `src/routes/composants.tsx` ; aucun changement dans les composants du kit, leurs tokens ou le barrel.
- Nouveau petit composant de catalogue `OverlayStage` : cadre de hauteur fixe (taille écran mobile pour Modal, AppTour et Drawer ; plus court pour Toaster), `overflow-hidden` et `transform` afin que les éléments en `position: fixed` du kit se placent dans le cadre et non dans la fenêtre. Utilisé avec `Case fullWidth`.
- État d'ouverture local à chaque exemple (ouvert par défaut) ; les états globaux `toast`, `modal`, `tour`, `drawer` et les instances montées en bas de page sont supprimés.
- Toaster : `duration={0}` au repos ; « Rejouer » remonte le composant avec la durée par défaut, puis le réaffiche à la fermeture automatique. Décalage bas neutralisé dans le cadre via `className` (pas de tab bar dans l'exemple).
- Bouton « Rejouer » : `LibappButton` secondaire existant, placé hors du cadre pour rester accessible quand le voile est affiché.
- Échap : les composants écoutent la fenêtre entière, donc Échap ferme tous les exemples ouverts ; comportement conservé et vérifié, « Rejouer » les rouvre.
- En mode comparaison de largeurs, chaque cadre garde son propre état.
- Fiches `Libapp_Toaster.md`, `Libapp_Modal.md`, `Libapp_AppTour.md`, `LibAppDrawer.md` : aucune règle de composant ne change ; seule la note sur le catalogue dans `DESIGN_SYSTEM.md` / `LOVABLE_KNOWLEDGE.md` est complétée (composants superposés affichés dans un cadre avec « Rejouer »), ainsi que `roadmap.md`.

## Vérifications

- Playwright sur `/composants` en 1175 px et 390 px : les six cadres affichent leur composant dès le chargement, rien ne déborde du cadre, le reste de la page reste cliquable.
- Pour chaque cas : fermeture par la croix, puis « Rejouer » le réaffiche ; fermeture automatique du Toaster après 5 secondes puis retour à l'affichage.
- Onglets de statut (Tous, Actuels, À vérifier, Prochains) inchangés pour ces sections.
- Suite de tests existante et build.
