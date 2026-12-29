# Composant : Tooltips (App tour)

**Statut : Prochain — bientôt développé.** Cette classification concerne la bulle `Tooltips` et sa version avec voile `TooltipsSpotlight`.

## Rôle & Contexte d'usage
Bulle d'aide contextuelle ou d'étape de visite guidée (*App tour*) pointant vers un élément précis de l'interface grâce à une flèche directionnelle (`Arrow`), affichant un compteur d'étapes (ex. `"1/2"`, composant `Tag` `neutral`), un titre, un texte explicatif facultatif et un bouton d'action (`Libapp_Button` ex. `"Suivant"`).

## Anatomie
1. **`Arrow` :** pointe triangulaire sur le bord indiqué par `position` (`Top` | `Bottom` | `Left` | `Right`). `arrowOffset` règle sa position en pourcentage le long du bord (0–100, défaut 50). Le placement protège les coins arrondis ; sa demi-largeur et sa hauteur utilisent `--tooltip-arrow-size`.
2. **Rangée du haut :** titre à gauche (Montserrat SemiBold 16/22 px, 2 lignes max, `--tooltip-title-text`) et croix de 16 px à droite, à 16 px du bord, dans une zone tactile de 24 × 24 px (« Fermer l'aide »).
3. **Texte d'accompagnement :** Source Sans Pro Regular 16/22 px, 2 lignes max, `--tooltip-body-text`, 8 px sous le titre.
4. **Rangée du bas (16 px sous le texte) :** compteur d'étapes à gauche, avec le composant `Tag` `neutral` (ex. « 1/3 »), annoncé « Étape 1 sur 3 », et bouton `LibappButton` primary `sm` 120 × 36 à droite : « Suivant », puis « Terminer » à la dernière étape.

## Propriétés
* `title` (2 lignes max), `description` (facultative, 2 lignes max), `step` (défaut 1), `totalSteps` (compteur masqué sans valeur), `ctaLabel` (défaut « Suivant », ou « Terminer » quand `step` atteint `totalSteps`), `position`, `arrowOffset`, `onNext`, `onClose` (affiche la croix).

## Dimensions & Tokens
* Largeur `--tooltip-width` (265 px), coins `--tooltip-radius` (12 px), marges `--tooltip-padding` (16 px), ombre `--tooltip-shadow` (= `--shadow-elevated`) autour de la bulle et de sa pointe (`filter: drop-shadow`), sans contour.
* Fond bulle et flèche : `--tooltip-bg-default` (= `--color-bg-surface`, blanc, comme Modal et Drawer).
* Typographie : `--tooltip-title-font-size` / `--tooltip-title-line-height`, `--tooltip-body-font-size` / `--tooltip-body-line-height`.
* Espacements : `--tooltip-text-gap` (8 px), `--tooltip-footer-gap` (16 px), `--tooltip-close-size` (24 px), `--tooltip-close-icon-size` (16 px).

## Usage
```tsx
<Tooltips title="Le titre peut passer sur deux lignes" description="Un texte d'accompagnement qui peut passer sur deux lignes" step={1} totalSteps={3} position="Top" onNext={next} onClose={close} />
```

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Limiter le titre et le texte d'accompagnement à **2 lignes maximum** chacun pour respecter la hauteur de `180px`.
  * Toujours permettre de quitter le tour guidé via la croix (16 px, zone tactile de 24 px) en haut à droite.
* **À éviter :**
  * Ne pas afficher plusieurs tooltips simultanément sur le même écran.

## Visite guidée avec voile (`TooltipsSpotlight`)
La flèche s’aligne automatiquement vers le centre de la cible après ajustement de la bulle aux limites du cadre. Pour plusieurs cibles, elle pointe vers le centre de leur ensemble. Un `arrowOffset` explicite permet un placement manuel. Sur Compte bancaire, `position="Top"` place la bulle sous « Prélèv. » avec la flèche décalée vers la droite, conformément à la capture. Ne pas déplacer la bulle avec une surcharge de page pour corriger la flèche.

`TooltipsSpotlight` compose la bulle avec un voile `--tooltip-overlay-bg` (#010035 à 60 %) et une découpe arrondie autour de `targetRef`. La cible reste visible et cliquable ; les autres interactions pointeur sont bloquées. `dismissOnBackdrop` (défaut `false`) ferme au clic sur le voile sans déclencher une action sous-jacente. `viewportBounded` (défaut `false`) limite le cadre à sa partie visible après défilement ; à utiliser pour les parcours sur des pages longues. Sans description, aucun paragraphe ni espace associé n’est rendu. Le contour utilise `--tooltip-spotlight-border` et les barres système sont les composants `LibappStatusBar` / `LibappHomeIndicator` en variante claire, au-dessus du voile.

```tsx
<TooltipsSpotlight
  open={open}
  targetRef={targetRef}
  containerRef={mobileFrameRef}
  title="RIB sur votre accueil"
  description="Retrouvez votre RIB directement depuis vos raccourcis."
  step={1}
  totalSteps={2}
  position="Bottom"
  onNext={next}
  onClose={close}
/>
```

`containerRef` limite le voile au cadre mobile ; sans cette référence, il couvre le viewport. La découpe suit les redimensionnements et le défilement. La bulle est nommée par son titre, Échap ferme le tour, Tab parcourt uniquement la cible et les actions de la bulle, puis le focus revient au déclencheur. Ne pas placer une seconde couche interactive au-dessus de la découpe.

### Plusieurs rubriques dans une même étape
`additionalTargetRefs` accepte une liste facultative de références supplémentaires distinctes, sans superposition des zones découpées. Chaque cible conserve sa propre découpe et son contour ; la bulle se positionne par rapport aux limites de leur ensemble. La navigation Tab inclut toutes les cibles, puis les actions de la bulle. Stabiliser la liste de références pour éviter de réinitialiser le focus lors des rendus.

`spotlightMode="grouped"` réunit les cibles dans une seule grande découpe arrondie, espace entre les éléments compris, avec un contour unique. Contact utilise ce mode pour réunir contestation et résiliation. Le défaut `separate` conserve une découpe par cible. N’utiliser le mode groupé que si aucun élément interactif non concerné ne se trouve entre les cibles.

```tsx
<TooltipsSpotlight open={open} targetRef={complaintRef} additionalTargetRefs={extraTargets} spotlightMode="grouped" containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez dans contact vos rubriques" position="Bottom" ctaLabel="Fermer" onNext={close} onClose={close} />
```

Ne pas découper tout un groupe si seules certaines entrées sont concernées. Sans `additionalTargetRefs`, le comportement à une seule cible est inchangé.

