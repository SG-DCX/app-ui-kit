# Données fictives pour l’accueil du proto

## Objectif
Remplacer les montants « xxx,xx € » et le nom générique du compte dans l’accueil par des données fictives réalistes, pour apprécier le rendu visuel.

## Données proposées
- Compte courant : **Compte principal**, numéro masqué **N° ****5643**, solde **2 458,73 €**.
- Carte Visa Premier rattachée : numéro masqué **N° ****9843**, montant à débit différé **− 386,42 €**.
- Livret A : numéro masqué **N° ****6145**, solde **8 750,00 €**.

## Périmètre
- Modifier uniquement les données passées aux widgets de `/maquettes/accueil`, sans changer les composants du kit, leurs styles ou le catalogue.
- Conserver les illustrations officielles, le tag Débit différé, les numéros masqués et la navigation existante.
- Utiliser des données locales de démonstration, sans connexion à un compte bancaire ni création de stockage.

## Vérification
Vérifier les montants, leur alignement et l’absence de débordement sur mobile et ordinateur, puis vérifier que le compte ouvre toujours sa page de détail.
