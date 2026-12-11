# SG DS App / LibApp

Les drawers ouverts et repliés utilisent leur ombre dédiée `--drawer-shadow`, distincte de `--shadow-elevated` des tuiles et bannières. Ne pas masquer cette ombre avec un conteneur intermédiaire ; voir la fiche LibApp_Drawer.md.

Utiliser les composants exportés par la bibliothèque plutôt que des copies. Le thème canonique est `src/styles.css`, qui charge les tokens de `src/tokens.css`. Ne jamais écrire de couleurs hexadécimales dans les composants ou les pages ; utiliser les tokens du kit. Les libellés de champs sont Regular, les actions SemiBold. Préserver les libellés accessibles complets même lorsque leur affichage est tronqué.

Les champs Input et Searchbar acceptent `infoText` pour une aide contextuelle optionnelle. Ils composent le déclencheur partagé LibappFieldInfo : icône info officielle, activation au toucher ou au clavier, fermeture par Échap ou hors de la bulle, retour du focus. Cette aide ne remplace ni le libellé ni le message d’erreur. Searchbar ne montre pas de libellé supplémentaire dans un header.

Utiliser les icônes officielles AppIcon et TabbarIcon. Les variantes filaires de navigation doivent rester optiquement homogènes ; les variantes sélectionnées conservent leurs silhouettes pleines et accents de marque. Ne pas simuler une sélection en remplissant la variante filaire.

Les notifications de l’accueil sont des ReviveHome compactes sans image, balayables et fermables individuellement, sans pastilles de pagination. Préserver les gouttières de leur zone défilante pour ne pas couper les ombres.

La documentation détaillée du kit est conservée dans `docs/design-system/LOVABLE_KNOWLEDGE.md` et les fiches associées. Les références sous `.lovable/rules/` sont produites lors de la publication ; ne pas les modifier à la main. Le catalogue `/composants` et les maquettes sont des surfaces de vérification, non des composants à réutiliser.

La jauge avant connexion utilise LibappHeader avec variant="preconnection" : en-tête blanc et dessin officiel SG avec signature, sans titre ni actions. Le SVG de référence sous src/assets/logos conserve les tracés fournis et les proportions intrinsèques ; ne pas recréer le logo. La barre de statut du dessin est illustrative, jamais une lecture de l’état système. Voir Libapp_Header.md pour les usages.
