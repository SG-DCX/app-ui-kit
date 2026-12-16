# Page Virements — capture du 16 décembre 2026

La maquette `/maquettes/virements` utilise `LibappHeader` en `logout-only`, titre VIREMENTS et retour de déconnexion vers la Jauge. Le fond conserve le token de page du kit.

Trois colonnes de tuiles carrées : Virements, Paiement mobile, Virement International, puis Virement PEL. Rubrique « Suivi et bénéficiaires » : Suivi virements, Gestion bénéficiaires. Rubrique « Gestion des plafonds » : Plafond virements, Plafond Wero. Utiliser `LibappTitle` pour les rubriques et conserver `LibappTabbar` avec l’onglet Virements actif et les barres système.

Le kit ne possède pas de variante de tuile carrée correspondant à cette capture. L’adaptation reste dans `Gaps.tsx`, sous un encart « Manquant : Tuile carrée », hors exports du kit. Elle ne devient pas une variante officielle de Tile ou GroupTile par déduction.

Les icônes fournies disponibles sont `arrows-left-right` et `user`. Les dessins précis International, PEL, sablier, plafonds et le logo Wero doivent être fournis ; leurs zones restent réservées, sans substitution générique.

Les destinations de démonstration existantes restent accessibles : Virements mène au Compte, Gestion bénéficiaires au parcours Bénéficiaire, Accueil via la navigation basse. Les autres entrées signalent que leur écran n’a pas été fourni, sans simuler un service bancaire.