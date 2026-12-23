# Flèche des bulles conforme à la capture

## Résultat attendu
Sur Compte bancaire, conserver la bulle sous « Prélèv. », avec sa flèche sur le bord supérieur, décalée à droite pour pointer exactement vers le raccourci, comme sur la capture. Conserver le titre, la croix, le bouton « Fermer » et les transitions.

## Changements
1. Modifier le composant d’origine **Tooltips**, pas uniquement cette page : permettre de régler la position de la flèche le long de chacun des quatre bords. Garder le centrage par défaut pour les usages existants.
2. Dans **TooltipsSpotlight**, calculer le décalage de la flèche vers la cible après placement de la bulle, même lorsque celle-ci est rapprochée du bord de l’écran. Protéger les coins arrondis pour que la flèche reste sur un bord droit.
3. Appliquer ce comportement au parcours Prélèvements et vérifier les parcours Wero et Contact, sans modifier leurs transitions ni le cadre unique de Contact.
4. Ajouter les exemples de flèche décalée au catalogue et mettre à jour la fiche du composant et ses informations de réutilisation. Le statut « Prochain — bientôt développé » reste inchangé.

## Vérification
- Contrôler Compte bancaire à 390 px, 320 px et dans l’aperçu desktop : bulle sous la cible, pointe alignée vers « Prélèv. », aucun débordement.
- Vérifier les quatre directions et le centrage par défaut du composant d’origine.
- Vérifier les fermetures et les parcours Wero et Contact.

## Détails techniques
- Conserver `position` pour choisir le bord de la flèche et ajouter une propriété typée de décalage, compatible avec les usages actuels.
- Réutiliser les tokens du kit pour la géométrie et les espacements ; synchroniser leurs représentations CSS et W3C si de nouveaux tokens sont nécessaires.
- Ajouter des tests ciblés de calcul d’alignement et de limitation aux coins.
