# Bannières Revive : publicité ciblée dans le carrousel de l'accueil

D'après le guide « Règles Revive », la capture fournie et le projet « Revive Banner ».

## Ce qui change pour les designers

1. **Nouveau composant « Revive »** (une bannière publicitaire, différente des notifications) avec ses 3 variantes autorisées :
   - **A** : visuel, titre, sous-titre (facultatif), bouton (facultatif)
   - **B** : visuel, tag, titre, sous-titre (facultatif), sans bouton
   - **C** : sans visuel, tag (facultatif), titre, mention légale, sans bouton
   - Le titre est obligatoire. Une partie du titre peut être en rouge.
   - Le bouton est un lien rouge avec chevron 16 px (« Découvrir › »), comme sur la capture.
2. **Format à l'accueil** : 316 × 136 px fixes, visuel de 87 px sur toute la hauteur (à gauche), marges intérieures de 16 px, croix 24 × 24 (dessin 9,5 px), ombre portée habituelle, fond blanc.
3. **Typographies** : tag Source Sans Pro SemiBold 14/20, titre Montserrat Bold 14/22, sous-titre et mention Regular 14/22, bouton SemiBold 16/24.
4. **Limites de caractères** (tag 20/30, titre 45 ou 65 avec visuel, 38 sans, sous-titre 30, mention 85, bouton 12) : signalées dans le catalogue quand elles sont dépassées, jamais de texte coupé.
5. **Espaces insécables automatiques** avant ! ? : ; % € » et après «.
6. **Carrousel de l'accueil** : notifications et bannières Revive mélangées, **5 tuiles maximum**, la suivante dépasse à droite, chacune se ferme et ne revient pas. La bannière « Les offres du moment » ne change pas.
7. **Pleine largeur hors accueil** (pages Connexion et Carte bancaire) : bannière seule, 16 px de marge, hauteur minimale 136 px qui grandit sur petit écran ; croix seulement sur Carte bancaire.
8. **Vérification de « Les offres du moment »** contre le guide : hauteur 76 px, titre 28, sous-titre 30, bouton 14 caractères, sous-titre retiré à 320 px, groupe limité à 398 px sur grand écran.
9. **Catalogue `/composants`** : section Revive avec A, B, C, en 320 / 390 / 430 px, et les versions Connexion / Carte bancaire. Maquette d'accueil mise à jour avec 2 notifications + 2 Revive.
10. **Documentation** : fiche dédiée, guides du kit et règles mises à jour.

## Point à confirmer
Les notifications font actuellement 300 px de large ; les Revive font 316 px selon le guide. Je garde ces deux largeurs dans le même carrousel, sauf indication contraire.

## Détails techniques
- Nouveau `src/components/ui/LibappRevive.tsx` (props typées : `variant`, `placement` accueil/connexion/carte, `visual`, `tag`, `title`, `highlight`, `subtitle`, `legal`, `cta`, `onDismiss`), exporté dans `src/index.ts`.
- Règles portées depuis `revive-rules.ts` du projet Revive Banner dans `src/lib/revive-rules.ts` (limites, variantes, utilitaire d'espaces insécables), avec tests Vitest : 5 tuiles max, limites, insécables, combinaisons interdites (tag + bouton, mention + bouton).
- Tokens `--revive-*` dans `tokens.css` et `tokens.w3c.json` ; police Montserrat chargée dans `__root.tsx`.
- `HomeNotifications` accepte des éléments mixtes et coupe à 5.
- Fiche `docs/design-system/Libapp_Revive.md`, mises à jour `DESIGN_SYSTEM.md`, `LOVABLE_KNOWLEDGE.md`, `AGENTS.md`, mémoire `design/revive-banners.md`.
- Visuel d'exemple : image de démonstration sans texte.
