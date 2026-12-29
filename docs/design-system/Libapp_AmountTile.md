# Composant : Libapp_AmountTile

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Tuile financière détaillée permettant d'afficher un plafond ou un montant de référence (ex. *Plafond de paiement : 3 000,00 €*, *Plafond de retrait*) accompagné soit d'une ventilation textuelle des sous-plafonds, soit d'une barre de progression (`Libapp_ProgressBar`), d'un bouton d'action (`Libapp_Button` ex. *Augmenter*) et d'un séparateur inférieur (`Divider`).

* **Écrans types :** Onglet `Cartes` (gestion des plafonds de paiement/retrait) et synthèse de limites financières.

## Anatomie
1. **`Title` (TEXT) :** Libellé principal à gauche (ex. `"Plafond de paiement"`), `Heading/H4` (`Montserrat SemiBold 14px`), `#000000`.
2. **`Amount` (TEXT) :** Montant aligné à droite (ex. `"3 000,00 €"`), `Heading/H4` (`Montserrat SemiBold 14px`), `#000000`.
3. **`Periodicity` (TEXT) :** Sous-libellé temporel (ex. `"mensuel (jusqu'au 28/02/2023)"`), `Caption/Regular` (`Source Sans Pro Regular 14px`), `#545454`.
4. **Zone centrale (selon `Type`) :**
   * *Variante texte détaillé :* Liste à puces explicative (`Dont : • 770,00 € par jour...`), `Caption/Regular` (`Source Sans Pro Regular 14px`), `#333333` / `#545454`.
   * *Variante jauge :* Instance `Libapp_ProgressBar` (`288px` de large).
5. **`Libapp_Button` (INSTANCE) :** Bouton centré (ex. `"Augmenter"`, variante `secondary`).
6. **`Divider` (INSTANCE) :** Ligne de séparation horizontale en bas de tuile.

## Propriétés & Variantes officielles
* **`Type` :**
  * `details` : Affiche la ventilation textuelle (`Dont : ...`) sous la périodicité.
  * `progress` : Affiche une instance `Libapp_ProgressBar` (`50 %`) sous la périodicité.
* **`title`, `amount`, `subtitle` (string) :** Libellé, montant formaté et périodicité.
* **`detailsList` (string[]) :** Puces explicatives (pour `Type="details"`).
* **`progressValue` & `progressLabel` :** Pourcentage et label (pour `Type="progress"`).
* **`actionLabel` & `onAction` :** Libellé et callback du `Libapp_Button` (ex. `"Augmenter"`).

## Dimensions & Tokens appliqués
* **Largeur conteneur :** `358px` (`--amounttile-width`, fluide jusqu’à `390px` moins 16 px de marge de chaque côté)
* **Typographie :**
  * Titre & Montant : `Heading/H4` — `Montserrat SemiBold 14px`, `var(--amounttile-title-text)` (`#000000`)
  * Périodicité : `Caption/Regular` — `Source Sans Pro Regular 14px`, `var(--amounttile-subtitle-text)` (`#545454`)
  * Détails : `Caption/Regular` — `Source Sans Pro Regular 14px`, `var(--amounttile-detail-text)` (`#333333`)
* **Sous-instances :** `Libapp_ProgressBar` (`288px`), `Libapp_Button` (`secondary`), `Divider` (`var(--amounttile-divider-color)`).

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Aligner le libellé à gauche et le montant en `Montserrat SemiBold 14px` à droite sur la première ligne.
  * Utiliser `Libapp_Button` en variante `secondary` pour l'action d'ajustement (`Augmenter`).
* **À éviter :**
  * Ne pas mélanger liste textuelle et `Libapp_ProgressBar` dans la même tuile.

