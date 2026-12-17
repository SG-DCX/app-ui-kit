# MessageInfo — croix plus petite et liens en 14 pt

## Constat vérifié
Les liens héritent actuellement de la taille 16 de ButtonLink. La croix remplit sa zone de 24 × 24 px, et sa colonne réduit la largeur disponible pour le texte et les liens sur toute la hauteur de l’encart.

## Corrections prévues
- Passer uniquement les liens intégrés de MessageInfo en **14 pt selon la convention du kit mobile (14 px dans l’aperçu)**, gris, SemiBold et soulignés. Ne pas modifier les autres ButtonLink du kit.
- Réduire le dessin de la croix à **16 × 16 px**, centré dans une zone cliquable conservée à **24 × 24 px**, avec focus visible et nom accessible.
- Réutiliser le pictogramme officiel `close` du kit à sa taille source.
- Réserver l’espace de fermeture uniquement à la première ligne : laisser le texte et les liens utiliser toute la largeur de leur colonne, sous la croix, sans changer leur alignement à droite de l’icône Info.
- Faire tenir les trois liens de la capture sur une seule ligne dans le cadre de référence de 390 px. Sur les écrans plus étroits ou avec texte agrandi, garder le retour à la ligne si nécessaire plutôt que couper le texte ou le faire déborder.
- Conserver le titre et le texte à leur taille actuelle, le fond bleu, les marges de 16 px, les trois actions et la fermeture de tout l’encart.

## Kit et vérifications
- Définir les tokens dédiés à la taille des liens et du dessin de fermeture dans les sources CSS et W3C.
- Actualiser les instructions et la fiche MessageInfo ; le Menu et l’exemple du catalogue bénéficieront de la correction du composant partagé.
- Vérifier visuellement Menu et catalogue à 390 px, sur ordinateur et sur petit écran : croix plus fine, liens sans retour dans le cadre de référence, aucune superposition ni troncature.
- Rejouer les tests des actions et de la fermeture.
