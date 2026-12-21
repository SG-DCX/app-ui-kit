# Page Contact depuis l’accueil

## Résultat attendu
Le bouton **Contact** de l’en-tête de l’accueil ouvre une page `/maquettes/contact` reprenant la capture, avec retour vers l’accueil et navigation basse du prototype actuel.

## Écran
- Utiliser `LibappHeader` en variante `back-only`, titre **Contact**, avec barre de statut intégrée.
- Placer le contenu 16 px sous l’en-tête et conserver 16 px de marge de chaque côté, dans le cadre mobile de 390 px.
- Composer trois blocs avec les composants du kit :
  1. Tuile **« Posez-moi une question »**, avec le pictogramme correspondant à la référence et le petit chevron officiel.
  2. Un `LibappGroupTile` regroupant les six entrées suivantes, avec leurs sous-titres :
     - **Messagerie** — Tous vos échanges avec SG
     - **Prendre Rendez-vous** — Échanger avec votre conseiller
     - **Agences & distributeurs** — Trouver les adresses et horaires
     - **Mes autres contacts** — Services et interlocuteurs utiles
     - **Aide** — Questions fréquentes et assistance
     - **Contestation ou réclamation** — Opération, carte, chèque…
  3. Une tuile `LibappTile` Simple **« Résilier un produit ou un service »**, sans pictogramme.
- Conserver les carrés de visuel, les séparateurs, les ombres, les arrondis et la typographie des composants du kit, sans recréer les cartes dans la page.
- Conserver la barre basse actuelle **Accueil / Virements / Cartes / SG IA / Menu**, avec Accueil sélectionné : ne pas rétablir les anciens libellés SoBot / Autres ni leurs dessins à partir de la capture.
- Réserver l’espace de la navigation basse pour que la dernière tuile reste accessible en faisant défiler la page.

## Pictogrammes dans la bibliothèque
Le fichier **Reco.svg** est un écran vectoriel complet, pas une icône isolée : extraire seulement les dessins nécessaires, jamais les textes, fonds de cartes ou barres système.

- Comparer les dessins avec `AppIcon` et la planche existante ; réutiliser les équivalents App disponibles, notamment le calendrier pour Rendez-vous.
- Pour les dessins sans équivalent fidèle dans la bibliothèque App, extraire les tracés du SVG fourni et les ajouter à la famille `AvenirIcon` existante. Les candidats concernent l’assistant, l’enveloppe de messagerie, la localisation, le conseiller, l’aide et la réclamation ; vérifier les correspondances avec `chat`, `user` et `edit-note` avant d’ajouter un doublon.
- Conserver le SVG reçu intact sous `src/assets/icons/`, documenter les zones d’extraction et préserver les tracés et graisses source dans leurs emplacements de 32 px, sans fabriquer d’autres tailles.
- Distinguer la provenance **extraite du SVG fourni** de celle des quatre pictogrammes Virements **reconstitués d’après une capture**.
- Ajouter les nouveaux dessins à `/icones` dans **« DS Avenir — à revoir pour aligner avec les nouveaux pictos »** et aux exports du kit. Garder cette annotation dans la galerie, pas sur l’écran Contact.
- Si la tuile SoBot impose son carré coloré contrairement à la référence, ajouter une présentation nommée à ce même composant, sans changer son rendu par défaut ; documenter et montrer cette présentation au catalogue.

## Interactions
- Relier l’action Contact de l’accueil à la nouvelle page sans modifier son pictogramme actuel.
- Le retour du header rejoint l’accueil ; les onglets bas utilisent les destinations déjà disponibles.
- « Posez-moi une question » ouvre le panneau bas du kit avec un contenu de démonstration et une fermeture accessible.
- Les six rubriques et la résiliation affichent un retour de démonstration **« écran non fourni »** tant que leurs pages n’ont pas été fournies : ne pas inventer de messagerie réelle, de prise de rendez-vous ou de procédure de résiliation.

## Détails techniques
- Ajouter la route et son titre, description et métadonnées propres ; ajouter Contact à l’inventaire actif du prototype, sans modifier les pages conservées hors parcours.
- Étendre l’inventaire Avenir avec une provenance par dessin et conserver les noms et usages des icônes Virements existantes.
- Mettre à jour les fiches Contact et Icônes, les instructions du kit, les exports et les informations consommateur des composants dont l’API change ; ne pas modifier les références générées sous `.lovable/rules/`.
- Utiliser uniquement les tokens du kit pour la présentation ; conserver les adaptations de démonstration hors des exports publics.

## Vérifications
- Tester **Accueil → Contact → retour Accueil**, les liens bas, l’ouverture et la fermeture de l’assistant et les retours des rubriques non fournies.
- Comparer visuellement à la capture sur 390 px ; vérifier 320 px et ordinateur, l’absence de débordement et l’accès à la résiliation au bas de la page.
- Vérifier les nouveaux pictogrammes dans la galerie et sur Contact, puis les icônes Virements pour éviter toute régression.
- Exécuter les tests concernés et vérifier l’absence d’erreurs de rendu.
