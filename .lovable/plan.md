# Identifiant : validation à 8 chiffres

## Comportement attendu
- L’identifiant doit contenir **exactement 8 chiffres**, même si la capture en montre six.
- Limiter la saisie à 8 chiffres, au clavier, par collage et avec le clavier numérique du prototype ; conserver les zéros initiaux.
- Dès que les 8 chiffres sont renseignés, afficher la coche verte cerclée à droite, comme sur la capture, sans modifier le contour neutre du champ.
- Retirer la coche dès qu’un chiffre est effacé. Le bouton **Valider** reste toujours actif.
- À la validation d’une saisie vide ou incomplète, afficher une erreur accessible précisant que l’identifiant doit comporter 8 chiffres ; ne pas ouvrir l’accueil.
- Avec 8 chiffres, Valider ouvre l’accueil de démonstration, sans réintroduire le code secret ni créer de session réelle.

## Réutilisation dans le kit
L’état `Valid` existe déjà dans `LibappInput`, mais ne dessine actuellement aucune coche. Lui ajouter le pictogramme officiel `check-circle`, avec les couleurs du kit et une confirmation accessible. La règle métier des 8 chiffres reste propre à l’écran Connexion : les autres champs ne changent pas de contraintes.

Conserver le fond blanc et la mention « Ecran à venir - pas encore dev » hors du téléphone. Mettre à jour la documentation de Connexion et d’Input, ainsi que les indications de consommation du kit.

## Détails techniques et vérification
- Utiliser une validation Zod stricte de huit chiffres avant l’action de continuation ; aucune opération serveur n’est ajoutée à ce prototype.
- Passer `maxLength={8}` au champ et appliquer la même limite dans la gestion commune de saisie.
- Piloter `Default`, `Error` et `Valid` depuis la valeur et la validation de Connexion, sans nouvelle variante.
- Ajouter des tests concrets : 7 chiffres refusés, 8 acceptés, neuvième chiffre non ajouté, collage limité, zéros initiaux préservés et effacement rendant la saisie incomplète.
- Vérifier le rendu de l’état validé dans Connexion et le catalogue, puis le parcours jusqu’à l’accueil à 390 et 320 px.
