# Classer les Tooltips comme « Prochain »

## Objectif
Faire apparaître **Tooltips** et sa version avec voile **TooltipsSpotlight** dans les composants **« Prochain — bientôt développé »**, comme le modèle ReviveHome, sans modifier leur apparence ni leur comportement.

## Changements
- Ajouter `Tooltips: "next"` dans le registre central des statuts.
- Afficher le statut **Prochain** sur les quatre exemples de flèches et sur l’exemple « Voile et cible interactive » du catalogue.
- Faire remonter toute la section Tooltips dans l’onglet **Prochains**, et la retirer des onglets **Actuels** et **À vérifier**.
- Mettre à jour la fiche Tooltips, les guides du kit et la mémoire des statuts pour préciser que la bulle et sa version avec voile sont prochainement développées.

## Vérifications
- Ajouter un test vérifiant le statut `next` de Tooltips et sa présence dans `sectionStatuses`.
- Contrôler dans `/composants` les onglets **Tous**, **Actuels** et **Prochains**, ainsi que les cinq exemples concernés.
- Vérifier que les interactions existantes de la visite ciblée restent inchangées.
