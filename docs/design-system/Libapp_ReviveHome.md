# Composant : Libapp_ReviveHome

## Rôle & contexte
Notification d’alerting uniquement. Un seul modèle, conforme à la capture du 16 décembre 2026. Elle partage le carrousel horizontal de l’accueil avec les bannières `LibappRevive` : 5 tuiles maximum, balayage, fermeture individuelle, aucune pastille.

## Anatomie
- Première ligne : date grise à gauche, croix à droite (`LibappButtonIcon` `Tertiary`, 32 × 32).
- Contenu : pictogramme officiel `AppIcon` de 32 px dans un carré de 48 px sur fond `--revivehome-visual-bg` ; à droite, ligne de compte grise puis titre Montserrat Bold 14/22.
- Carte blanche, radius 8 px, ombre Elevated, sans contour. Largeur 316 px, hauteur 136 px **au minimum** : elle grandit avec un titre long ou un texte agrandi, sans rien couper. Dans le carrousel, toutes les tuiles prennent la hauteur de la plus grande. Padding gauche 16 px, droit 24 px, écart 16 px.

## API
`title`, `info`, `date` et `onDismiss` sont obligatoires. `icon` personnalise le pictogramme officiel (portefeuille par défaut). `dismissLabel` nomme la fermeture. `onClick` rend le contenu activable au clavier, indépendamment de la croix. `className`, ref et attributs HTML sont transmis.
Aucune prop `version`, `visual` ou `description` : pas de variante éditoriale, compacte, sans date, avec tag ou sans croix.

## Assemblage
Le carrousel reste 16 px sous le header et réserve des gouttières pour ne pas couper les ombres. Notifications et bannières mesurent 316 px. Il disparaît lorsque toutes ses tuiles sont fermées.
Refonte de la famille Revive en cours. Le statut **Prochain** est conservé pour le modèle unique dans `component-status.ts` ; ses usages en maquette sont signalés par `StatusFrame`.

```tsx
<LibappReviveHome date="3 décembre 2026" info="Compte N°0385 76543 7632"
  title="Vous avez reçu un virement instantané" onDismiss={dismissAlert} />
```
