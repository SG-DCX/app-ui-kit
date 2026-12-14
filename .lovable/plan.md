# Accès rapides : rond 56 × 56, picto 32 px, texte 16 px

## Constat
- Le composant propose deux tailles (48 et 56) et la taille par défaut est 48 : sur l'accueil et la page compte, les ronds font donc 48 px, le picto 24 px et le texte 14 px.
- La zone est limitée à 58 px de large et le texte est tronqué : « Relevés » en 16 px risque d'être coupé, contrairement à votre capture.

## Ce qui change
1. **Une seule taille** : rond 56 × 56 sur fond #F1F1FA avec l'ombre déjà documentée, pictogramme officiel 32 × 32, texte Source Sans Pro SemiBold 16 px centré, 8 px sous le rond. Suppression de la taille 48.
2. **Texte jamais tronqué** : la zone s'élargit au besoin (sur une seule ligne), comme sur votre capture ; grille de 4 par ligne sur l'accueil.
3. **Maquettes accueil et compte, catalogue `/composants`** : mises à jour (pictos passés en 32 px, cas « 48 » retiré).
4. **Documentation** : fiche `Libapp_Quickaccess.md`, guides, mémoire « Accès rapides », test sur les mesures.

## Détails techniques
- Tokens `--quickaccess-size` (56px), `--quickaccess-icon-size` (32px), `--quickaccess-label-font-size` (16px), `--quickaccess-label-gap` (8px) dans `tokens.css` et `tokens.w3c.json`.
- Prop `size` retirée de `LibappQuickaccess` ; appels avec `size={48}` nettoyés.
