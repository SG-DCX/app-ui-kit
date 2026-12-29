# Composant : Libapp_OptionCard

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Carte horizontale pleine largeur (`390px × 112px`) présentant une option ou fonctionnalité de carte bancaire (ex. *Options Crédit*, *Options e-Carte Bleue*, *Paiement sans contact*), son état de souscription (*Non souscrit* / *Actif*), un visuel illustratif à gauche et une action ou flèche à droite.

## Anatomie
1. **Conteneur :** largeur `390px`, hauteur `112px` au minimum, fond blanc.
2. **Photo (`imageSrc`) :** à gauche, `128px` de large, sur toute la hauteur de la carte et recadrée au centre. Décorative, donc ignorée par le lecteur d'écran. Ce n'est jamais un pictogramme ; sans photo, un fond gris neutre la remplace.
3. **Titre (`title`) :** `Montserrat SemiBold 14/20px`, deux lignes au maximum.
4. **Information (`showInfo`, optionnelle) :** « i » de `16px` dans une zone tactile de `24px`.
5. **Statut (`status`) :** `Source Sans Pro 14/20px`, gris pour « Non souscrit », vert pour « Actif ».
6. **Action :** « Non souscrit » affiche `Libapp_ButtonLink` « Découvrir » avec chevron à droite ; « Actif » affiche un chevron.

## Propriétés
* **`title` (string)**, **`status` (`Non souscrit` | `Actif`)**, **`imageSrc` (string, optionnel)**.
* **`showInfo` (boolean)** et **`onInfoClick`** ; **`onAction`** : action de « Découvrir » ou du chevron.

## Tokens
`--optioncard-*` pour les dimensions, `--color-bg-muted` pour le fond sans photo, `--buttonlink-*` pour « Découvrir ».

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Choisir une photo sans texte, d'au moins `256 × 224px`.
  * Garder un titre court : au-delà de deux lignes, il est coupé.
* **À éviter :**
  * Remplacer la photo par un pictogramme.
  * Mettre « Découvrir » en rouge ou refaire le lien à la main.

## Accessibilité
Le lecteur d'écran lit « Découvrir » suivi du titre de l'option : plusieurs cartes se suivent sans lien ambigu.
