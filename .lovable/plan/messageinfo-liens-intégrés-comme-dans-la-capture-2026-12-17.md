# MessageInfo — liens intégrés comme dans la capture

## Résultat attendu
Le Menu affichera un seul encart bleu contenant l’icône d’information, « Rubriques déplacées », le texte explicatif, les trois liens soulignés et la croix de fermeture, conformément à la capture.

## Changements prévus
- Étendre le composant **MessageInfo** existant avec un titre facultatif et des liens facultatifs, sans créer un autre composant ni ajouter de statuts colorés.
- Aligner le titre, le texte et les liens dans la même colonne, à droite de l’icône. Placer la croix en haut à droite.
- Reprendre les textes de la capture :
  - **Rubriques déplacées**
  - Découvrez où elles se trouvent désormais
  - Retrouver Wero
  - Retrouver Prélèvements
  - Contestation, réclamation, résiliation
- Afficher les trois liens **à l’intérieur du fond et du contour bleus**, empilés, gris et soulignés, en réutilisant ButtonLink. Autoriser le retour à la ligne du lien long, sans troncature.
- Conserver les marges latérales de 16 px du Menu et la fermeture de l’ensemble de l’encart. Garder les actions actuelles des liens : informer que l’écran correspondant n’est pas encore fourni.
- Ajouter cet exemple au catalogue, en conservant les exemples de MessageInfo sans titre ni liens.

## Détails techniques
- Ajouter des propriétés typées `title` et `links` à `LibappMessageInfo`, avec libellé et callback pour chaque lien ; les propriétés restent facultatives pour préserver les usages existants.
- Remplacer la composition séparée dans `MenuRelocatedInfo` par un MessageInfo portant tout le contenu.
- Utiliser les tokens du kit pour la typographie, les couleurs et les espacements ; conserver le ref, les attributs HTML, le rôle d’information et les focus visibles.
- Mettre à jour la fiche du composant, les consignes du Menu, les instructions du kit et l’enrichissement du catalogue publié pour remplacer la règle devenue obsolète « sans titre, liens séparés ».

## Vérifications
- Tester les callbacks des trois liens et de la fermeture, ainsi que la compatibilité des usages sans liens.
- Vérifier visuellement le Menu et le catalogue sur mobile et ordinateur : tous les liens dans l’encart, alignements fidèles à la capture, aucun débordement.
