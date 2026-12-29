# Composant : Libapp_ButtonAction

## Rôle & Contexte d'usage
Bouton compact blanc, avec pictogramme et libellé court, pour agir sur l'objet affiché juste au-dessus. Extrait de `Libapp_CB Detail` (« Changer ma carte », « Ajouter une option »).

## Anatomie
1. **Conteneur :** fond blanc, contour gris 1 px, arrondi `8px`, ombre `--buttonaction-shadow`, `36px` de haut au minimum.
2. **Pictogramme :** AppIcon officiel, `16px`, décoratif.
3. **Libellé :** `Source Sans Pro SemiBold 14/22px`. Il passe à la ligne si le texte est agrandi.

## Propriétés
`label` (string), `icon` (AppIcon 16 px), `onClick` et attributs de bouton.

## Tokens
`--buttonaction-bg`, `-text`, `-border`, `-border-width`, `-height`, `-padding-x`, `-gap`, `-radius`, `-icon-size`, `-font-size`, `-line-height`, `-shadow`.

## Règles d'usage (À faire / À éviter)
* **À faire :**
  * Les poser par deux, espacés de `8px` : ils se partagent la largeur à parts égales.
  * Côte à côte : c'est une exception validée, comme `Libapp_Quickaccess`. Ailleurs, les boutons s'empilent.
  * Commencer le libellé par un verbe.
* **À éviter :**
  * L'action principale d'un écran : utiliser `Libapp_Button`.
  * Plus de deux par rangée.
  * Un lien vers une autre page dans un texte : utiliser `Libapp_ButtonLink`.

## Accessibilité
Zone tactile de `36px`, focus commun `libapp-focus` (rouge, 2 px).

```tsx
<div className="flex gap-[var(--cbdetail-actions-gap)]">
  <LibappButtonAction label="Changer ma carte" icon={<AppIcon name="sync" size={16} />} onClick={change} />
  <LibappButtonAction label="Ajouter une option" icon={<AppIcon name="plus" size={16} />} onClick={add} />
</div>
```
