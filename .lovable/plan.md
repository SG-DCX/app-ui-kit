# Compte bancaire conforme à la capture

## 1. Onglets : enregistrer la version en production
- Ajouter au composant Onglets du kit la version **en production** de la capture : libellés foncés, trait actif foncé sous la rubrique sélectionnée, sans rouge.
- Conserver la version actuelle à trait rouge, désormais classée **Prochain — bientôt développé**.
- La page Compte bancaire garde la version rouge (comme vous l'autorisez), avec sa mention « Prochain » dans l'aperçu.
- Les deux versions apparaissent dans le catalogue (Actuels pour la version en production, Prochains pour la rouge) et dans la fiche Onglets.

## 2. Pictogramme Prélèvements
- Enregistrer votre SVG tel quel, sans redessin, dans la famille des pictogrammes **DS Avenir** du kit (32 px, couleur héritée).
- L'afficher dans la bibliothèque d'icônes avec la mention « DS Avenir — à revoir pour aligner avec les nouveaux pictos ».
- L'utiliser pour le raccourci **« Prélèv. »** de Compte bancaire, à la place du pictogramme actuel. Le parcours guidé « Retrouver Prélèvements » continue de pointer dessus.

## 3. Page Compte bancaire revue d'après la capture
- **Solde** : montant vert plus grand, icône info à droite, ligne « Autorisation de découvert : 500,00 € » avec montant souligné.
- **Raccourcis** : RIB, Relevés, Budget, Prélèv. répartis sur la largeur, comme sur la capture.
- **Pointer mes opérations :** libellé en gras à gauche, interrupteur à droite.
- **Opérations** regroupées par date en gris (04/08/2026, 21/07/2026, 10/07/2026…), avec les données fictives de la capture :
  - virement reçu 400,00 € en vert, et dans la même carte la ligne « CB Visa N° **** 0717 » avec l'image de carte du kit, le tag gris « Débit différé » et – 690,01 € ;
  - Cotisation Jazz – 3,68 € ;
  - virement Wero reçu 20,00 € en vert.
- Tuiles du kit conservées (ombre, rayon 8 px, sans contour), montants positifs en vert.
- Header fixe, barre d'onglets du bas et parcours guidé inchangés.

## Éléments sans équivalent dans le kit
- Les **pastilles colorées de catégorie** (rond vert « virement reçu », rond bleu « voiture ») n'existent pas dans le kit : elles seront affichées avec la mention **Manquant** tant que les dessins officiels ne sont pas fournis.
- La **carte regroupant deux lignes** (virement + carte bancaire) sera composée avec les tuiles existantes ; si le rendu exige une nouvelle variante de tuile, elle sera signalée **À vérifier**.

## Détails techniques
- `LibappTabs` : nouvelle option `color="neutral"` + tokens `--tabs-neutral-*` (CSS et W3C) ; statut `Tabs:black` → `next` dans `component-status.ts`, cas du catalogue et test associés.
- `AvenirIcon` : entrée `direct-debit`, provenance `supplied-svg`, original sous `src/assets/icons/Prelevements.svg`.
- `compte.tsx` : recomposition avec `LibappTile`, `Tag`, catalogue des cartes, `Missing` pour les pastilles ; `targetRef` du parcours conservé.
- Mise à jour de `Libapp_Tabs.md`, `Icones_App.md`, `design-system.json`, catalogue `/composants`, tests ciblés et contrôle visuel à 390 px.
