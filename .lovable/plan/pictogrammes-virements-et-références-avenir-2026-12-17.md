# Pictogrammes Virements et références Avenir

## Résultat attendu
Reconstituer les pictogrammes de la capture dans la page Virements et réserver les mentions de provenance et de révision à la bibliothèque d’icônes, pour garder le proto lisible.

## Pictogrammes
- Réutiliser les dessins du kit lorsqu’ils correspondent : doubles flèches Virements, logo Wero officiel et bénéficiaire. Vérifier visuellement leur correspondance avec la capture avant de choisir la version.
- Reconstituer en SVG les dessins sans équivalent fidèle : globe avec flèches pour International, flèche entrant dans le cercle PEL, sablier cerclé pour Suivi et graphique à trois barres avec flèche courbe pour les deux plafonds.
- Ne pas substituer `globe-cursor`, `money-bag-pel` ou `coins-trend` à ces dessins : leurs silhouettes diffèrent de la capture.
- Présenter ces reconstitutions comme **« DS Avenir — à revoir pour aligner avec les nouveaux pictos »**, et non comme des SVG officiels fournis. Conserver le logo Wero original sans le redessiner ni changer ses couleurs.

## Bibliothèque d’icônes
- Ajouter une rubrique distincte **« DS Avenir — à revoir »** dans `/icones`, avec le dessin, son nom, son usage dans Virements et la mention d’alignement.
- Permettre de retrouver ces dessins avec la recherche de la galerie et distinguer clairement les références Avenir des pictogrammes App confirmés.
- Documenter la provenance « reconstitué d’après capture » et les tailles réellement préparées, sans annoncer des déclinaisons non créées.

## Proto Virements
- Remplir les zones actuellement vides et utiliser le même dessin pour Plafond virements et Plafond Wero.
- Respecter les proportions, le centrage et l’alignement des pictogrammes de la capture, avec les couleurs du kit.
- Ne pas afficher les mentions Avenir, « à revoir » ou les encadrements de diagnostic sur cette page ; conserver les écarts de kit dans la documentation, sans officialiser les tuiles carrées.
- Conserver les libellés, les trois colonnes, les rubriques, les boutons et la navigation existante.

## Détails techniques
- Isoler les SVG reconstitués et leurs métadonnées de provenance dans un module d’iconographie, séparé des dessins App officiels ; le partager entre la galerie et le proto.
- Garder les tuiles carrées comme composition d’aperçu, hors du barrel public du kit.
- Actualiser la fiche Virements, la documentation des icônes et les consignes pour que les autres assistants conservent cette distinction.

## Vérifications
- Comparer les huit tuiles à la capture sur mobile et ordinateur, sans pictogramme vide ni annotation dans le proto.
- Vérifier la recherche et la rubrique Avenir dans la galerie, ainsi que les pictogrammes App et le logo Wero existants.
- Tester le classement des références Avenir et les liens Virements / bénéficiaires / navigation basse, sans modifier le fonctionnement de démonstration.
