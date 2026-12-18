# Proto de l'app : entrée directe sur l'accueil

## Ce qui change pour vous

1. **Carte « Proto de l'app »** (page d'arrivée) : un clic ouvre directement l'accueil de l'app, sans passer par la liste des maquettes.
   - La puce « Webviews Avenir identifiées » est remplacée par « Jauge, menu et profil », pour décrire ce que contient réellement le proto.

2. **Parcours conservé dans le proto**, navigable depuis l'accueil comme aujourd'hui :
   - Accueil
   - Jauge, atteinte par l'icône de déconnexion en haut à droite (accueil, Virements, Menu)
   - Connexion par code secret, qui ramène de la jauge à l'accueil
   - Virements
   - Menu
   - Profil
   - Compte bancaire

3. **Pages retirées du proto, conservées en accès caché** :
   - Simulateur — Projet
   - Simulateur — Charges
   - Proposition de financement
   - Ajout d'un bénéficiaire
   - Changement de code secret

   Elles ne sont plus supprimées ni visibles : elles restent regroupées sur une page « Pages masquées » (l'ancienne liste des maquettes), ouverte par un lien discret en haut de la page d'arrivée, sur la pastille « Espace de conception ». Elles pourront être supprimées plus tard en une fois.

4. **Liens internes vers ces pages masquées** : dans Virements, « Gestion bénéficiaires », et dans le Menu, « Connexion & Sécurité », n'ouvrent plus ces écrans ; ils affichent le message « écran non fourni » déjà utilisé pour les autres entrées.

5. **Retour vers la page d'arrivée** : sur ordinateur, un lien discret « ← Accueil du kit » reste disponible au-dessus du cadre mobile du proto, hors de l'écran de l'app.

## Point à confirmer à l'approbation

Changement de code secret et Ajout d'un bénéficiaire sont aujourd'hui reliés au Menu et à Virements. Le plan les masque, selon votre liste. Dites-le si vous préférez les garder accessibles dans le proto.

## Détails techniques

- `src/routes/index.tsx` : `Link to="/maquettes/accueil"`, puce mise à jour, pastille d'en-tête transformée en `Link to="/maquettes"` avec nom accessible.
- `src/components/screens/maquette-pages.ts` : inventaire scindé en pages du proto et pages masquées ; `src/routes/maquettes/index.tsx` n'affiche plus que les pages masquées, avec titre et métadonnées adaptés.
- `src/routes/maquettes/virements.tsx` et `menu.tsx` : remplacement des deux navigations par le toaster existant.
- Retours des pages masquées (`onBack`) pointés vers `/maquettes`.
- Tests de routage mis à jour : la carte Proto mène à `/maquettes/accueil`, la déconnexion mène à la jauge, les pages masquées ne sont listées que sur `/maquettes`.
- `AGENTS.md`, `docs/design-system/Menu_Layout.md`, `Virements_Layout.md`, mémoire « Univers des maquettes » et `roadmap.md` mis à jour ; vérification Playwright du parcours complet sur mobile et ordinateur.
