# Parcours guidé « Retrouver Wero »

## Résultat attendu
Créer le parcours à deux étapes montré dans les captures, avec les composants existants du kit, sans refaire le Menu, l’Accueil ni Virements. Conserver l’orthographe officielle « Wero » déjà affichée.

## 1. Départ depuis le Menu
- « Retrouver Wero » ouvre l’Accueil et lance uniquement ce parcours guidé, à la place du message d’écran non fourni.
- Les deux autres liens conservent leur comportement actuel : aucun parcours supplémentaire n’est demandé.
- Les trois liens ont déjà une hauteur cliquable de 24 px, vérifiée dans l’aperçu. Garantir une cible d’au moins **24 × 24 px**, sans gonfler les marges, changer la typographie ni tronquer les libellés. Vérifier qu’ils restent atteignables au défilement, sans être masqués par la navigation basse.

## 2. Étape 1 — Accueil
- Faire défiler automatiquement l’Accueil jusqu’au widget « Paiement mobile » Wero, en le laissant visible au-dessus de la navigation basse.
- Afficher `TooltipsSpotlight` avec une vraie découpe autour du widget, le voile et les barres système claires du kit.
- Reprendre la capture : titre **« Wero sur votre accueil »**, compteur **1/2**, bouton **« Suivant »**, croix de fermeture ; ne pas ajouter de texte explicatif absent de la référence.
- Positionner la bulle au-dessus du widget, avec sa pointe vers celui-ci ; adapter le placement aux petits écrans sans recouvrir la cible ou les actions.
- « Suivant » ouvre Virements à l’étape 2. La croix, Échap ou un appui ailleurs sur l’écran ferment la visite.

## 3. Étape 2 — Virements
- Mettre en évidence uniquement la tuile Wero **« Paiement mobile »**, sans modifier les autres tuiles ni la navigation actuelle.
- Reprendre la capture : bulle sous la tuile, titre **« Wero dans virements »**, compteur **2/2**, bouton **« Fermer »** et croix.
- « Fermer », la croix, Échap ou un appui sur un autre élément de la page ferment immédiatement la visite, sans déclencher involontairement une action située sous le voile.
- Après fermeture, la page courante reste affichée et retrouve ses interactions habituelles. Une nouvelle ouverture depuis le Menu recommence à l’étape 1 ; une navigation ordinaire vers ces pages ne lance pas la visite.

## Détails techniques
- Conserver la logique du parcours dans les surfaces de maquette, hors des exports publics du kit, et transmettre l’étape par une navigation typée et validée entre les pages existantes.
- Ajouter les références nécessaires aux cibles et au cadre mobile visible. Le voile doit rester limité à l’écran mobile effectivement visible, même après le défilement de l’Accueil.
- Étendre `TooltipsSpotlight` avec une option explicite de fermeture au clic sur le voile, activée pour ce parcours seulement : le comportement bloquant des autres usages reste inchangé.
- Permettre une bulle sans description et sans espace vide associé, en conservant le comportement des usages avec description ; synchroniser documentation et exemples du kit pour toute évolution de cette API.
- Préserver le header fixe et le repli particulier de l’Accueil, le focus visible, la navigation clavier, l’annonce des étapes et un retour de focus vers un élément présent sur la page courante.
- Respecter la réduction des animations pour le défilement automatique.
- Signaler hors de l’écran mobile le statut **« Prochain — bientôt développé »** de Tooltips et TooltipsSpotlight. La tuile carrée de Virements reste une composition de prototype, pas un nouveau composant officiel.

## Vérifications
- Ajouter des tests ciblés : départ à l’étape 1, passage à l’étape 2, fermeture et relance, absence de lancement en navigation normale, fermeture sur le voile sans déclencher l’action dessous, conservation du comportement par défaut du spotlight.
- Vérifier dans l’aperçu le parcours complet depuis le Menu : défilement, widget visible, découpe, « Suivant », tuile Wero, « Fermer », croix, Échap et appui ailleurs.
- Mesurer les trois cibles tactiles et vérifier les libellés complets, le focus et les placements sur ordinateur et en largeurs mobiles de 390 et 320 px.

## Hors périmètre
Pas de nouvel écran bancaire, de service Wero réel, de conversion React Native ni d’Inspecteur dev ajouté à ce parcours.
