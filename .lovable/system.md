# SG DS App / LibApp

Les drawers ouverts et repliés utilisent leur ombre dédiée `--drawer-shadow`, distincte de `--shadow-elevated` des tuiles et bannières. Ne pas masquer cette ombre avec un conteneur intermédiaire ; voir la fiche LibApp_Drawer.md.

Utiliser les composants exportés par la bibliothèque plutôt que des copies. Le thème partagé est `src/theme.css`, importé par le barrel et par la feuille de l’aperçu : tokens, polices locales et correspondances Tailwind v4. Les consommateurs utilisent Tailwind v4 avec son plugin Vite et `@import "tailwindcss"` dans leur feuille principale ; importer également `@/design-system/{slug}/theme.css` dans cette feuille pour que Tailwind y lise la déclaration `@source` et compile les classes des composants copiés. Un import direct de composant doit aussi charger ce thème. Ne pas importer `src/styles.css`, qui contient les styles propres à l’aperçu. Les polices sont sous `src/assets/fonts/` avec leurs licences, sans chargement Google Fonts à ajouter. Ne jamais écrire de couleurs hexadécimales dans les composants ou les pages ; utiliser les tokens du kit. Les libellés de champs sont Regular, les actions SemiBold. Préserver les libellés accessibles complets même lorsque leur affichage est tronqué.

Les champs Input et Searchbar acceptent `infoText` pour une aide contextuelle optionnelle. Ils composent le déclencheur partagé LibappFieldInfo : icône info officielle, activation au toucher ou au clavier, fermeture par Échap ou hors de la bulle, retour du focus. Cette aide ne remplace ni le libellé ni le message d’erreur. Searchbar ne montre pas de libellé supplémentaire dans un header.

Utiliser les icônes officielles AppIcon et TabbarIcon. Les variantes filaires de navigation doivent rester optiquement homogènes ; les variantes sélectionnées conservent leurs silhouettes pleines et accents de marque. Ne pas simuler une sélection en remplissant la variante filaire.

Les notifications de l’accueil sont des ReviveHome compactes sans image, balayables et fermables individuellement, sans pastilles de pagination. Préserver les gouttières de leur zone défilante pour ne pas couper les ombres.

La documentation détaillée du kit est conservée dans `docs/design-system/LOVABLE_KNOWLEDGE.md` et les fiches associées. Les références sous `.lovable/rules/` sont produites lors de la publication ; ne pas les modifier à la main. Le catalogue `/composants` et les maquettes sont des surfaces de vérification, non des composants à réutiliser.

La jauge avant connexion utilise LibappHeader avec variant="preconnection" : en-tête blanc et dessin officiel SG avec signature, sans titre ni actions. Le SVG de référence sous src/assets/logos conserve les tracés fournis et les proportions intrinsèques ; ne pas recréer le logo. La barre de statut du dessin est illustrative, jamais une lecture de l’état système. Voir Libapp_Header.md pour les usages.

- Pictogrammes : 5 tailles seulement (16, 24, 32, 48, 64 px), marges intérieures 1 / 1,5 / 2 / 3 / 4 px, traits 1,2 / 1,5 / 1,8 / 2,1 / 2,4 px, dessin centré qui remplit la zone utile sur un axe. Voir `Icones_App.md`.
- Code secret : grandes étoiles pleines dans des ronds de 32 px, remplissage animé, effacement chiffre par chiffre jamais désactivé, « Valider » toujours actif avec erreur rouge (saisie incomplète ou code incorrect). Voir `Libapp_Secretcode.md`.
- Flèches et chevrons dans les boutons (ButtonLink, tertiaire…) : pictogramme en 16 px, jamais 24 px.
