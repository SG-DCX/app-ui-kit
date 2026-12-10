# Supprimer l'audit RAAM et créer une page « Catalogue des composants »

## 1. Retrait de l'audit RAAM (IA)
- Supprimer la page `/audit-raam`, sa route serveur, ses règles de prompt et son test.
- Retirer le lien depuis l'accueil du kit et la règle correspondante dans les instructions du projet.
- Les règles RAAM 1.1 des guides de design restent en place (seul l'outil IA disparaît).

## 2. Nouvelle page `/composants`
Une page de revue visuelle, accessible depuis l'accueil du kit (« Ressources du kit »), qui montre les 33 composants du kit, chacun dans une section titrée avec tous ses états et variantes côte à côte, sur le fond de l'app (#FBFBFB), dans le cadre mobile 390 px.

Pour chaque composant, une section avec :
- son nom et un lien vers sa fiche de documentation ;
- une grille de cas étiquetés (ex. « Primaire / défaut », « Primaire / avec icône », « Secondaire », « Tertiaire », tailles…) ;
- les états interactifs visibles en même temps quand c'est possible : défaut, focus, rempli, erreur, lecture seule, sélectionné / non sélectionné, coché / décoché, ouvert / fermé ;
- pour les composants superposés (panneau bas, fenêtre, visite guidée, message flottant, infobulle) : un aperçu figé plus un bouton pour l'ouvrir en vrai.

Une barre de sommaire en haut (ancres par composant) pour naviguer vite.

Exemples de couverture : boutons (3 variantes × tailles × icône gauche/droite), bouton icône, lien, chevron, champs (texte, mot de passe, montant, quantité, zone de texte, avec aide, erreur, lecture seule), case à cocher, interrupteurs iOS et Android, onglets, barre de navigation (chaque onglet sélectionné), widget (12 variantes), cartes bancaires (7 types), tuiles, groupe de tuiles, Revive (accueil, offres, catégorie), jauge (0, 56, 100 %), progression, étapes, tags, messages d'info (types), notifications toaster, code secret, recherche, titres, en-tête.

## Détails techniques
- Supprimer `src/routes/audit-raam.tsx`, `src/routes/api/audit-raam.ts`, `src/lib/raam-audit.ts`, `src/test/raam-audit.test.ts` ; retirer la règle AGENTS.md associée.
- Créer `src/routes/composants.tsx` (head title/description), lecture préalable de chaque `Libapp*.tsx` pour couvrir exactement leurs props/variantes réelles ; un petit helper local `Case` (étiquette + rendu) stylé uniquement avec les tokens.
- États focus/hover statiques non simulables : afficher le défaut et noter « au clavier » pour focus.
- Ajouter une règle AGENTS.md : la page `/composants` doit montrer tout nouveau composant ou variante du kit.
- Vérification : build, tests Vitest, capture Playwright à 390 px.
