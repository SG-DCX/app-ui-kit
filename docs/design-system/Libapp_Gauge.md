# Libapp_Gauge — Jauge de seuil

Composant réutilisable de l'accueil avant connexion, intégré dans `/maquettes/jauge`.

- `value` : progression de 0 à 100, bornée dans cet intervalle.
- `label` : nom accessible de la jauge.
- `children` : bienvenue, montant masqué/visible et indication de seuil.
- `className` : adaptation du placement.

La piste et la progression sont des arcs SVG avec extrémités arrondies (`strokeLinecap="round"`). Le tracé n'est pas recadré par un conteneur masquant ses bouts. Largeur fluide, maximum 320 px.

Couleurs issues des tokens existants `--progressbar-track-bg` et `--progressbar-fill-bg` ; textes via `--color-text-primary` et `--color-text-secondary`.