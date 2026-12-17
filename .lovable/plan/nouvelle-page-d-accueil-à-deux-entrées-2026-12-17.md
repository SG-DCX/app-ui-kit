# Nouvelle page d’accueil à deux entrées

## Résultat attendu

Transformer `/` en un portail moderne, clair et responsive, distinct des écrans mobiles du prototype. La page présente exactement deux grandes entrées :

1. **Proto de l’app** — l’application de référence, sa home, ses écrans et les parcours déjà recréés.
2. **Kit UI App** — la notice d’utilisation, les icônes officielles et le catalogue des composants.

## Direction visuelle

- Une page Web ample et aérée, sur le fond clair du kit, avec les polices locales, les couleurs et les ombres définies par les tokens ; aucun hexadécimal ajouté.
- Un en-tête éditorial discret « SG · DS App », un titre principal visible et une courte phrase expliquant les deux espaces.
- Deux grandes cartes côte à côte sur desktop, empilées sur mobile, avec titres, descriptions, listes de contenus et appels à l’action explicites.
- **Proto de l’app** : une composition visuelle autour de la capture d’accueil existante, présentée comme un aperçu de téléphone, avec un accent rouge de marque.
- **Kit UI App** : une composition légère à partir des pictogrammes officiels et de trois repères « Notice », « Icônes », « Composants », sans créer de nouveaux dessins.
- Survol et focus clavier visibles, cartes entièrement navigables, libellés accessibles complets et absence de défilement horizontal.

## Navigation et contenus

- **Proto de l’app** mène à `/maquettes`, renommé visuellement « Proto de l’app » tout en conservant les rubriques App native LibApp, Webviews Avenir web et Univers à préciser.
- Créer `/kit-ui-app`, un sommaire dédié avec trois cartes vers `/notice`, `/icones` et `/composants`, plus un retour à l’accueil.
- Dans la notice, la galerie d’icônes et le catalogue, remplacer les retours génériques par un retour cohérent vers **Kit UI App**.
- Conserver toutes les pages, tous les parcours et leurs liens actuels ; ne modifier ni les composants du kit ni les maquettes elles-mêmes.
- Actualiser les titres et descriptions de partage des pages d’accueil, du prototype et du sommaire du kit.

## Mise en œuvre technique

- Refondre `src/routes/index.tsx` et ajouter la route `src/routes/kit-ui-app.tsx` avec les liens TanStack Router typés.
- Réutiliser l’image d’accueil existante et `AppIcon` pour les illustrations ; garder ces compositions propres à l’aperçu, hors du barrel de la bibliothèque.
- Adapter les liens de retour dans `src/routes/maquettes/index.tsx`, `src/routes/notice.tsx`, `src/routes/icones.tsx` et `src/routes/composants.tsx`.

## Vérifications

- Contrôler les deux entrées, les trois liens du Kit UI App et tous les retours.
- Vérifier le rendu à 1175 px et 390 px avec Playwright, les focus clavier, l’absence de contenu coupé et les erreurs navigateur.
- Ajouter ou adapter un test ciblé pour les destinations principales, exécuter les tests concernés puis contrôler le build.
