# Paiement mobile — conformité à la capture

## Résultat attendu
Reprendre le bloc « Paiement mobile » sélectionné, dans l’accueil et dans l’exemple Wero du catalogue, sans modifier les autres sections.

- Titre et menu à trois points au-dessus de la carte.
- Carte blanche avec ombre, sans contour extérieur ; conserver le filet horizontal entre les deux rangées.
- Première rangée : visuel Wero dans un carré jaune arrondi, « Accéder au service » et chevron gris à droite. Le carré occupe toute la zone du visuel, sans fond mauve intermédiaire.
- Deuxième rangée : trois actions régulièrement réparties, avec libellés « Demander », « QR code », « Envoyer » sous les cercles.
- Cercles blancs ombrés pour Demander et QR code ; cercle rouge ombré pour Envoyer. Flèche simple vers le bas, QR encadré de repères de scan, flèche simple blanche vers le haut — pas de bac de téléchargement ni d’avion en papier.
- Conserver les mesures du kit : cercles 56 × 56 px, pictogrammes 32 × 32 px, libellés SemiBold 16 px à 8 px sous les cercles ; reprendre les proportions et espacements de la capture dans le cadre mobile de 390 px.

## Sources graphiques à fournir
Le bloc actuel affiche « wero » comme texte dans un petit rectangle jaune ; aucun logo Wero officiel n’est présent dans les assets examinés. Pour reproduire exactement la marque de la capture, fournir son SVG ou PNG officiel : ne pas redessiner le logo ni le remplacer par du texte. Toute flèche exacte absente de la bibliothèque sera également signalée, plutôt que substituée par un pictogramme différent.

## Détails techniques
- Corriger la composition de la variante `Wero` de `LibappWidget`, sans changer les cartes Compte, Épargne ou les autres services.
- Mettre à jour les visuels passés par l’accueil et le catalogue ; réutiliser `LibappButtonIcon` avec libellé.
- Conserver les tokens existants pour les dimensions et couleurs ; ajouter uniquement les tokens spécifiques nécessaires au visuel Wero, avec leurs équivalents W3C.
- Ranger le logo officiel sous `src/assets/logos/` afin qu’il accompagne la bibliothèque chez les consommateurs.
- Mettre à jour la fiche Widget, les guides et les informations du catalogue ; corriger la mention contradictoire de cercles 32 px dans la fiche Wero.

## Vérification
- Comparer le bloc à la capture sur mobile et sur ordinateur, en vérifiant l’absence de chevauchement avec la navigation basse.
- Vérifier les noms accessibles et l’activation clavier des trois actions et de l’accès au service.
- Exécuter les tests concernés et contrôler que les autres variantes du Widget conservent leur présentation.
