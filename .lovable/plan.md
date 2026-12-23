# Parcours guidé vers Contact

## Résultat attendu
Depuis le Menu, « Contestation, réclamation, résiliation » ouvre Contact avec la même transition courte et fluide que Wero et Prélèvements.

- Bref retour visuel sur le lien sélectionné, puis ouverture douce de Contact, sans détour par l’Accueil ni fausse sélection d’un onglet Contact.
- Si nécessaire, défilement visible vers les deux rubriques avant l’apparition du voile.
- Mise en évidence simultanée de « Contestation ou réclamation » et « Résilier un produit ou un service », sans éclairer les autres entrées du groupe ni changer leur présentation.
- Bulle au-dessus des rubriques, selon la capture : « Retrouvez dans contact vos rubriques », bouton « Fermer », croix, sans compteur ni description.
- Fermeture par bouton, croix, Échap ou appui ailleurs ; un appui sur une rubrique mise en évidence ferme également l’aide sans ouvrir un service indisponible pendant la visite.
- Disparition douce, sans changement de page ; relancer le lien du Menu redémarre la visite.

## Préservation et accessibilité
- Conserver les textes, pictogrammes, espacements et navigation actuels de Contact et du Menu.
- Réutiliser les composants du kit ; les bulles gardent la mention extérieure « Prochain — bientôt développé ».
- Préserver les cibles d’au moins 24 × 24 px, le focus visible, les barres système et le header fixe.
- Respecter « Réduire les animations », éviter les doubles déclenchements et annuler les animations lorsqu’on quitte la page.
- Une visite ordinaire de Contact ne déclenche pas l’aide et conserve ses actions actuelles.

## Détails techniques
- Ajouter un paramètre de visite facultatif validé pour Contact et une branche au lien existant du Menu.
- Réutiliser la coordination des animations existantes dans les surfaces de maquette, hors du kit exporté.
- Étendre TooltipsSpotlight de manière compatible pour découper deux cibles distinctes et placer la bulle au-dessus de leur ensemble ; conserver le comportement des usages à une seule cible.
- Si cette extension est nécessaire, documenter son API, enrichir le catalogue et les références du composant, sans modifier manuellement les références générées de publication.

## Vérifications
- Tester départ depuis le Menu, fermeture, relance et ouverture normale de Contact sans aide.
- Vérifier les deux découpes, le défilement, le placement de la bulle et les fermetures sur ordinateur, à 390 px et à 320 px.
- Vérifier les animations réduites et l’absence de régression sur Wero, Prélèvements et les autres usages de TooltipsSpotlight.

## Hors périmètre
Aucun nouvel écran de contestation ou de résiliation, aucune action bancaire réelle, aucun changement des composants métier ou des données du prototype.
