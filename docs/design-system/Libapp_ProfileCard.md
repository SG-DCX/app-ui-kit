# Composant : Libapp_ProfileCard

Carte réutilisable du profil dans le Menu, disponible au catalogue dans Contenus → ProfileCard et exportée depuis `src/index.ts`.

## Anatomie
- Carte blanche, rayon et ombre de tuile, sans contour, largeur disponible et retrait intérieur 16 px.
- Avatar de 64 × 64 px, pictogramme officiel `user` de 32 px blanc sur fond gris foncé ; écart avatar–texte de 16 px.
- Nom et sous-titre avec les styles GroupTile (Montserrat Bold et Source Sans Pro Regular, 14 px).
- Chevron officiel de 16 px sur la ligne du nom, écart de 4 px ; sous-titre sur toute la colonne, sans troncature.
- Dernière connexion sous le séparateur GroupTile, en dehors du bouton de navigation.

## API
`name`, `subtitle`, `lastConnection` sont obligatoires. `lastConnectionLabel` personnalise le libellé de la ligne inférieure ; `children` permet un complément. `onClick` et les attributs natifs du bouton sont transmis ; la ref cible le bouton, `className` est fusionné sur la carte. Une seule présentation, pas de variantes supplémentaires ni d’état désactivé.

## Accessibilité et thème
Navigation au clavier, focus visible, nom accessible complet et dessins décoratifs masqués. Le texte peut se replier sur petit écran ou en texte agrandi. Le composant charge `theme.css` et utilise uniquement les tokens existants, sans nouvelle valeur visuelle.

```tsx
<LibappProfileCard
  name="Camille Rosaline"
  subtitle="Coordonnées • Identité • Résidence"
  lastConnection="12/10/2026 à 16h56"
  onClick={openProfile}
/>
```

Ne pas recréer la carte dans les maquettes, lui ajouter une mention Manquant, tronquer ses textes ou modifier le dessin du chevron.