# Supprimer les pictogrammes non conformes de la tuile

## Correction prévue
- Conserver la tuile « Compte courant », son libellé, son numéro et son montant, mais supprimer son pictogramme et l’espace réservé à celui-ci.
- Appliquer cette règle aux tuiles `CompteDetail` et `CompteDetail Disabled` dans le composant d’origine, pour corriger aussi leurs usages dans les maquettes.
- Supprimer également le pictogramme d’assistance sélectionné : le dessin `MessageCircleQuestion` actuellement utilisé par défaut dans `SoBot`. Ne pas le remplacer par un dessin inventé ni laisser une pastille vide.
- Conserver l’avatar de la version bénéficiaire ; ne pas modifier les pictogrammes des autres composants du kit.

## Détails techniques
- Retirer le pictogramme bancaire automatique et le dessin d’assistance de `src/components/ui/LibappTile.tsx`. Pour `SoBot`, afficher un visuel uniquement lorsqu’il est explicitement fourni.
- Mettre à jour les exemples concernés du catalogue et la fiche `Libapp_Tile.md`, ainsi que les passages correspondants des guides et les informations publiées du kit.
- Reporter ces corrections dans la roadmap lors de l’implémentation.

## Vérification
- Vérifier visuellement les versions concernées dans `/composants`, puis les tuiles de `/maquettes/compte` et l’assistance de `/maquettes/jauge`.
- Contrôler l’alignement du texte et du montant, l’absence d’espace vide et le maintien des actions existantes, sur mobile et ordinateur.
- Exécuter les tests ciblés existants et contrôler les erreurs de compilation.
