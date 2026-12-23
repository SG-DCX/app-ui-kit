---
name: handoff-dev-mobile
description: Préparer un livrable développeur mobile pour un écran ou un parcours, avec spécifications, règles de gestion et extraits React Native indicatifs. À utiliser pour « prépare le livrable dev », « handoff », « code React Native pour les devs » ou « ajoute le mode Inspecteur dev », avec cas d’usage cliquables et fiches de fonctionnement.
---

# Handoff développeur mobile — DCX

Prépare une livraison fidèle au prototype, en français, pour les développeurs mobiles. Ne confonds pas une simulation web avec une implémentation native validée. Ne convertis pas l’application entière lorsque la demande porte sur une fiche ou un inspecteur.

## Préparation et sources

- Identifie l’écran ou le parcours demandé ; demande lequel uniquement s’il ne peut pas être déduit du contexte.
- Lis ses sources, les règles du projet, les tokens et les fiches des composants du design system connecté.
- Suis `ctx-app-mobile` pour les règles transverses ; conserve le détail des variantes, tailles, pictogrammes et statuts dans le kit, sans les réinventer.
- Distingue les règles confirmées, les comportements de démonstration et les décisions produit restant à définir. N’invente ni règle bancaire ni appel à une API réelle.
- Réutilise les composants existants. Indique les composants manquants et ceux à porter en natif ; ne présente pas un composant web comme déjà disponible en React Native.

## Livrable écrit — cinq volets

### 1. Fiche d’identité

Donne le nom fonctionnel, l’identifiant technique suggéré, le point d’entrée, l’objectif et la destination après l’action principale. Précise le type : écran natif ou contenu web affiché dans une vraie WebView native. Pour une WebView, documente la source connue (URL ou contenu embarqué), l’ouverture, le retour et la fermeture ; marque toute information inconnue « À définir ». Un contenu WebView reste du web : ne le présente pas comme du React Native.

### 2. Structure et extraits React Native

Décris la composition et la correspondance entre chaque composant web et son équivalent natif existant ou à créer. Donne des extraits TypeScript indicatifs, avec leurs dépendances et hypothèses, à adapter à l’architecture de l’équipe et à tester sur iOS et Android.

- Reprends les tokens, les polices et les assets officiels du kit, sans inventer de couleurs ou redessiner les pictogrammes.
- Distingue les APIs web des APIs natives ; ne recopie pas des classes CSS ou des attributs HTML sur des vues natives.
- Utilise le clavier et les barres système du téléphone, pas leurs dessins de démonstration.
- Décris la gestion des zones de sécurité, du focus et du bouton au-dessus du clavier selon `ctx-app-mobile`.
- Ne promets pas du code « prêt à intégrer » ou « testé en natif » sans validation réelle. La génération de ces extraits n’implique pas une conversion du projet.

### 3. Fonctionnement et règles de gestion

Pour chaque action, indique : déclencheur, conditions, contrôles, résultat visible, navigation, message d’erreur et conservation des données saisies. Documente les états initial, valide, erreur, chargement et vide uniquement lorsqu’ils concernent l’écran ; ne crée pas un scénario sans fondement.

Présente les règles sous forme vérifiable : « Si …, alors … ». Identifie explicitement ce que le prototype simule et ce que le produit doit confirmer. Une validation de format ne prouve pas l’identité d’un client.

### 4. Textes exacts

Fournis un tableau : élément, libellé français exact, contexte d’affichage. Inclus les titres, champs, aides, erreurs, boutons et confirmations réellement présents. Préserve les libellés accessibles complets même lorsque leur affichage est tronqué.

### 5. Accessibilité et vérification

Applique `ctx-app-mobile` et les exigences du kit. Documente les noms, rôles et états accessibles, l’ordre de lecture, les annonces d’erreur et le focus. Conserve la cible minimale de référence de 24 × 24 px, et précise son adaptation en unités natives sans conversion arbitraire par la densité de l’écran. Sépare ce qui a été vérifié dans le prototype web de ce qui doit être testé sur appareil, notamment VoiceOver, TalkBack et le clavier.

## 6. Inspecteur interactif — uniquement à la demande

Conserve l’aperçu original. Place la bascule « Aperçu / Inspecteur dev », les boutons de cas d’usage et les explications hors de l’écran mobile.

- En Aperçu, conserve les actions et la navigation du prototype.
- En Inspecteur, propose les cas d’usage fondés sur l’écran ; leur sélection actualise réellement son état. Ajoute des repères numérotés et une sélection accessible au clavier.
- Au clic sur un élément, mets-le en évidence et affiche sa fiche : composant et variante, statut du kit, état de livraison, règles de gestion, comportement au toucher, accessibilité, extrait natif indicatif et points à confirmer.
- Sépare le statut du kit (« Actuel », « À vérifier », « Prochain » selon la source) de l’état de livraison (« existant en natif », « à porter », « à confirmer », « ne pas recréer »).
- Signale visiblement les composants à créer ou à porter. Pour un clavier ou une barre système dessinés dans la maquette, indique « ne pas recréer : utiliser l’élément système natif ».
- Garde les scénarios et les explications dans une surface de vérification distincte des composants réutilisables ; ils ne doivent pas être exportés avec le kit.
- Vérifie les changements de scénario, la sélection, la fiche correspondante et le retour à l’Aperçu sur ordinateur et sur petit écran. Rapporte les limites non vérifiées.

## Exemples de déclenchement

- « Prépare le livrable dev de Connexion » : produis les cinq volets, sans ajouter d’inspecteur à l’application.
- « Ajoute le mode Inspecteur dev de Connexion » : conserve l’écran et propose ses cas documentés ; distingue la vérification du format de toute authentification réelle.
- « Explique cette page WebView aux devs » : décris le contenu web et son contrat avec l’application native, sans prétendre que la page est une vue native.
