/** Preview-only inventory: active prototype and retained pages, classified by universe. */
export const PROTO_ENTRY = "/maquettes/accueil";
export const MAQUETTE_GROUPS = [
  {
    id: "native",
    title: "App native — LibApp",
    description: "Écrans de l’application native utilisant le kit LibApp.",
    pages: [
      ["/maquettes/accueil", "HP — Accès rapides, Wero activé"],
      ["/maquettes/jauge", "Jauge — solde masqué"],
      ["/maquettes/connexion", "Connexion — code secret"],
      ["/maquettes/virements", "Virements — accès aux bénéficiaires"],
      ["/maquettes/menu", "Menu"],
      ["/maquettes/contact", "Contact — Messagerie, rendez-vous et assistance"],
      ["/maquettes/profil", "Profil — Coordonnées, Identité, Résidence fiscale"],
      ["/maquettes/compte", "Compte bancaire — Objectif à terme"],
    ],
  },
  {
    id: "native-retained",
    title: "App native — pages conservées",
    description: "Écrans conservés hors du parcours principal.",
    pages: [["/maquettes/code-secret", "Changement code secret — saisie et erreurs"]],
  },
  {
    id: "webview",
    title: "Webviews — Avenir web",
    description: "Pages web intégrées à l’app, relevant du design system Avenir web et non de LibApp. Les recréations actuelles restent à aligner sur Avenir web.",
    pages: [
      ["/maquettes/simulateur-projet", "Simulateur — Étape 1 Projet"],
      ["/maquettes/simulateur-charges", "Simulateur — Étape 18 Charges"],
      ["/maquettes/proposition", "Proposition de financement"],
    ],
  },
  {
    id: "unconfirmed",
    title: "Univers à préciser",
    description: "Le rattachement de ce parcours à LibApp ou Avenir web reste à confirmer.",
    pages: [
      ["/maquettes/beneficiaire", "Virement — Ajout bénéficiaire (3 étapes)"],
    ],
  },
] as const;

export const PROTO_PAGES = MAQUETTE_GROUPS[0].pages;
export const HIDDEN_MAQUETTE_GROUPS = MAQUETTE_GROUPS.filter((group) => group.id !== "native");
