# Revoir la barre de recherche

## Modifications prévues
- Corriger **le composant initial Searchbar**, afin que tous ses usages héritent des ajustements, et pas seulement le catalogue.
- Conserver **deux versions** conformes aux captures : champ blanc **sans contour sur le header rouge**, et champ blanc **avec contour gris sur fond blanc**.
- Rendre le **titre au-dessus facultatif** sur fond blanc ; ne jamais en afficher dans le header. Conserver un nom accessible pour la recherche même sans titre visible.
- Fixer le bouton loupe et le bouton d’effacement à **32 × 32 px**, centrés verticalement, avec **8 px entre eux** et **8 px de retrait intérieur en haut, en bas et à droite**. La pilule aura donc une hauteur de **48 px**.
- Afficher la croix seulement lorsqu’une recherche est saisie : bouton circulaire **gris clair, sans contour**, avec croix foncée. Garder la loupe blanche sur son bouton rouge.
- Préserver la recherche au clavier, l’effacement avec retour du focus, les erreurs accessibles et l’aide facultative du libellé.

## Catalogue et vérification
- Présenter **les deux versions côte à côte** dans le catalogue : header rouge à gauche et fond blanc à droite, avec le même exemple de recherche pour faciliter la comparaison.
- Montrer chaque version sans titre par défaut, avec exemples vides et saisis pour vérifier la croix.
- Conserver un exemple sur fond blanc avec titre et aide facultatifs, ainsi que l’état d’erreur.
- Vérifier visuellement à **390 px** et dans le catalogue sur ordinateur : dimensions, espacements, absence de contour de la croix et absence de débordement.
- Tester la saisie, le lancement au clic et par Entrée, puis l’effacement et le retour du focus.

## Détails techniques et documentation
Le composant actuel utilise une loupe de 36 px, un effacement de 24 px avec contour et une pilule de 44 px. Les contextes `header` et `standalone` existent déjà : les conserver plutôt que créer deux composants.

- Définir les dimensions, espacements et fond de l’effacement dans les tokens CSS et leur source W3C, avec styles de focus visibles.
- Mettre à jour la fiche Searchbar, les guides maîtres, les instructions de la bibliothèque et les exemples du catalogue publié.
- Clarifier que la règle du bouton pleine hauteur concerne les styles **Search / Inputs Action du composant Input**, et non les boutons circulaires de **Searchbar**.
- Ajouter les tests de comportement nécessaires et exécuter les tests existants concernés.

Aucune modification des autres champs ni ajout de nouvelle fonction de recherche.
