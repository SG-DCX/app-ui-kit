# Composant : Libapp_ProgressBar

> ⚠️ **À vérifier :** la présence de ce composant dans le Storybook officiel n'est pas confirmée. Avant de l'utiliser, vérifier qu'il existe vraiment ; dans les maquettes, l'envelopper dans `<ToVerify name>`.


## Rôle & Contexte d'usage
Indicateur linéaire de progression permettant de communiquer visuellement à l'utilisateur l'avancement ou le temps d'attente estimé avant l'exécution d'une tâche, la finalisation d'un traitement (génération de document, téléchargement d'avis de faisabilité, synchronisation) ou le chargement d'un écran.

* **Contextes d'utilisation :** Écrans de chargement intermédiaires, traitement asynchrone d'opérations ou suivi de complétion d'un dossier.
* **Différence avec un Stepper :** `Libapp_ProgressBar` exprime un pourcentage continu ou par paliers de `10%` à `100%` accompagné d'un libellé explicatif (`Label`), tandis que le Stepper segmente les étapes nommées d'un tunnel de souscription.

## Anatomie
Selon la planche officielle *Anatomy* :
1. **`%` (TEXT) :** Valeur numérique du pourcentage centrée au-dessus de la barre (ex. `"50 %"`), style `Heading/H3` (`Montserrat Bold 14px`), couleur `--progressbar-percentage-text`.
2. **`progressbar` (INSTANCE) :** Piste horizontale de `288px × 4px` découpée en **10 segments** de `29px × 4px` (`10%` à `100%`) remplis progressivement de gauche à droite en vert succès (`--progressbar-fill-bg`) sur une piste neutre (`--progressbar-track-bg`).
3. **`Titre` (TEXT) :** Libellé descriptif centré sous la barre (ex. `"Label"`), style `Caption/Regular` (`Source Sans Pro Regular 14px`), couleur `--progressbar-label-text`.

## Propriétés & Variantes officielles
* **`Devices` (Variant) :**
  * `Mobile` *(défaut)* : Largeur fixe de `288px`, hauteur totale `56px`.
* **`value` (number, `0` à `100`) :** Pourcentage d'avancement affiché en tête (`50 %`) et pilotant le remplissage de l'instance `progressbar` (par paliers de `10%` dans la spec Figma : `10%`, `20%`, ..., `100%`).
* **`label` (string, défaut `"Label"`) :** Texte explicatif affiché sous la barre (`Titre`).
* **`showPercentage` (boolean, défaut `true`) :** Affiche ou masque l'indicateur chiffré `%` au-dessus de la barre.

## Dimensions & Tokens appliqués
* **Dimensions globales (`Devices: Mobile`) :**
  * **Largeur totale :** `288px`
  * **Hauteur totale :** `56px`
* **Sous-éléments :**
  * **`progressbar` (INSTANCE) :** `288px × 4px` (composée de 10 segments unitaires `10%` à `100%` de `29px × 4px` chacun)
  * **Typographie `%` :** `Heading/H3` — `Montserrat Bold 14px`, couleur `var(--progressbar-percentage-text)` (`#000000`)
  * **Typographie `Titre` :** `Caption/Regular` — `Source Sans Pro Regular 14px`, couleur `var(--progressbar-label-text)` (`#000000`)
* **Couleurs :**
  * Texte `%` : `var(--progressbar-percentage-text)` (`var(--color-text-primary)` / `#000000`)
  * Texte `Titre` : `var(--progressbar-label-text)` (`var(--color-text-primary)` / `#000000`)
  * Barre remplie (progression) : `var(--progressbar-fill-bg)` (`var(--color-bg-status-success)` / `#29873D`)
  * Piste vide (arrière-plan) : `var(--progressbar-track-bg)` (`var(--color-border-disabled)` / `#F4F5F6` ou `#E0E0E0` `[À confirmer]`)

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Toujours accompagner la barre d'un libellé clair (`Titre`) précisant l'action en cours (ex. *"Chargement de vos documents..."*).
  * Renseigner les attributs ARIA natifs (`role="progressbar"`, `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={100}`, `aria-label`) pour la restitution par les lecteurs d'écran.
  * Conserver la largeur standard de `288px` centrée dans le viewport mobile `390px`.
* **À éviter :**
  * Ne jamais afficher une barre de progression figée indéfiniment sans retour d'état ou message explicatif.
  * Ne pas utiliser `Libapp_ProgressBar` pour afficher une jauge financière de solde ou de plafond de carte (utiliser le composant Jauge dédié).
  * Ne pas remplacer la police `Montserrat Bold 14px` du pourcentage par un style léger : la hiérarchie visuelle repose sur le contraste entre `Montserrat Bold` (`%`) et `Source Sans Pro Regular` (`Titre`).

