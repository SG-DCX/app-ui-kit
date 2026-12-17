# Extraire les pictogrammes de la planche SVG

## Ce que contient le fichier
Le SVG fourni contient **731 groupes de dessins délimités**, principalement aux tailles **16, 24, 32, 48 et 64 px**. Ce nombre comprend des tailles et des versions distinctes : il ne correspond pas à 731 pictogrammes différents. Les noms des pictogrammes ne sont pas conservés dans les groupes inspectés ; ils devront être identifiés visuellement.

## Réalisation
1. **Conserver l’original intact** dans les assets du kit et créer une extraction reproductible.
2. **Séparer tous les dessins un à un** en fichiers SVG autonomes. Retirer les fonds de planche, cadres de présentation et annotations ; conserver les tracés, épaisseurs, proportions, masques et découpes nécessaires à chaque dessin.
3. **Regrouper les tailles et versions** d’un même pictogramme, en distinguant notamment les dessins filaires et pleins. Utiliser les tailles déjà dessinées dans l’export, sans les reconstruire avec le générateur actuel.
4. **Comparer avec les icônes existantes du kit** : conserver leurs noms publics lorsqu’une correspondance est confirmée, ajouter les nouvelles icônes avec des noms explicites, et ne pas remplacer les logos ou icônes de navigation sans correspondance certaine. Présenter séparément les dessins dont l’identification reste incertaine, avec une référence stable à la planche.
5. **Intégrer au catalogue Icônes** chaque pictogramme identifié, ses versions et les tailles réellement disponibles. Les choix ne doivent jamais afficher un dessin vide ; une taille absente sera signalée, sans inventer de tracé.
6. **Mettre à jour les usages et la documentation** pour que les projets utilisant le kit récupèrent les SVG individuels, leurs noms et leurs variantes. Les pictogrammes monochromes héritent de la couleur du kit ; les logos conservent leurs couleurs.

## Détails techniques
- Conserver les fichiers nécessaires sous `src/assets/` et `src/components/icons/` pour leur transmission aux projets consommateurs.
- L’extraction doit lire les limites des groupes depuis leurs `clipPath`, recentrer chaque dessin dans son repère local et embarquer uniquement ses définitions nécessaires.
- Préserver les références de masques et de découpes et assurer l’unicité des identifiants lors du rendu de plusieurs icônes.
- Produire un inventaire associant chaque groupe source à son fichier, sa taille, sa version et son nom confirmé ou provisoire.
- Étendre l’accès via AppIcon et ses exports seulement selon les variantes réellement trouvées. Garder la compatibilité des usages existants.

## Vérification
- Rendre et inspecter la planche et les SVG extraits pour vérifier les correspondances et l’absence de cadres ou textes parasites.
- Vérifier que les 731 groupes sont tous pris en compte : intégrés, regroupés en variantes, ou explicitement signalés comme cas particuliers.
- Tester les cinq tailles, les références SVG, la liste des noms et l’absence de rendu vide.
- Vérifier le catalogue sur mobile et ordinateur, puis quelques usages dans Menu, Profil et Accueil pour éviter les régressions.

## Limite explicite
Les noms absents de l’export seront attribués uniquement lorsque le dessin est identifiable ; les autres resteront visibles dans une liste à confirmer, sans substitution inventée.
