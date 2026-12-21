# Connexion — écran à venir

Afficher « Ecran à venir - pas encore dev » hors du téléphone, au-dessus de son cadre, également sur petit écran. Cette annotation ne change pas les statuts des composants.

La première étape demande l’identifiant : titre, LibappInput sans répétition visible du libellé, interrupteur système partagé, LibappFieldInfo, bouton Valider et ButtonLink Identifiant oublié. Conserver les marges latérales de 16 px et le bouton fixe du kit. Input reste À vérifier ; Secretcode reste Prochain.

Le clavier numérique en trois colonnes est une adaptation web de démonstration, réservée à la maquette et non exportée. La saisie physique et les touches alimentent le même champ. L’effacement enlève un chiffre. Valider reste actif, y compris à vide : une erreur est alors annoncée. Un identifiant de exactement 8 chiffres ouvre directement l’accueil de démonstration. Aucun identifiant, choix de mémorisation ni session n’est enregistré.

Le logo « SG — Parlons argent » de la capture attend son fichier officiel. En attendant, conserver le dessin officiel existant sans le redessiner ni inventer une signature.

## Mise à jour du 21 décembre

Fond d’écran blanc. L’étape « Saisissez votre code secret » est retirée du parcours : « Valider » avec un identifiant de exactement 8 chiffres ouvre directement l’accueil de démonstration, sans session réelle. Toute mention antérieure du code secret ou du code 123456 sur cet écran est caduque.

## Identifiant complet
La saisie est limitée à 8 chiffres, y compris par collage et clavier de prévisualisation, sans supprimer les zéros initiaux. La validation Zod refuse toute valeur ne correspondant pas à huit chiffres. À huit chiffres, Input passe en Valid : coche verte officielle et contour neutre ; un effacement retire cet état. Valider reste actif ; une saisie vide ou incomplète affiche une erreur accessible demandant exactement 8 chiffres.
