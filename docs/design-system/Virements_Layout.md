# Page Virements — capture du 16 décembre 2026

La maquette `/maquettes/virements` utilise `LibappHeader` en `logout-only`, titre VIREMENTS et retour de déconnexion vers la Jauge. Le fond conserve le token de page du kit.

Trois colonnes de tuiles carrées : Virements, Paiement mobile, Virement International, puis Virement PEL. Rubrique « Suivi et bénéficiaires » : Suivi virements, Gestion bénéficiaires. Rubrique « Gestion des plafonds » : Plafond virements, Plafond Wero. Utiliser `LibappTitle` pour les rubriques et conserver `LibappTabbar` avec l’onglet Virements actif et les barres système.

Le kit ne possède pas de variante de tuile carrée correspondant à cette capture. L’adaptation reste dans `Gaps.tsx`, hors exports du kit. Les encadrements de diagnostic sont masqués dans ce proto pour préserver la référence visuelle. Elle ne devient pas une variante officielle de Tile ou GroupTile par déduction.

Les icônes App `arrows-left-right`, `user` et le logo Wero officiel sont réutilisés. International, PEL, Suivi et Plafonds sont reconstitués d’après la capture du 17 décembre via `AvenirIcon`, en 32 px. Le même dessin Plafonds sert aux deux entrées. Leur mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos » apparaît uniquement dans la bibliothèque `/icones`, pas sur le proto. Ces dessins ne sont pas des SVG officiels du kit App.

Les destinations de démonstration existantes restent accessibles : Virements mène au Compte, Gestion bénéficiaires affiche « écran non fourni » (le parcours Bénéficiaire reste dans les pages masquées), Accueil via la navigation basse. Les autres entrées signalent que leur écran n’a pas été fourni, sans simuler un service bancaire.