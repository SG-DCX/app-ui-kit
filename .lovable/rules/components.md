# Components

Component catalog for **App-UI-kit**. Import all components from `@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff`.

### AppIcon

```ts
import { AppIcon } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Pictogrammes officiels avec tracés source par taille et versions outline, flattened, compact, compact-flattened. Le chevron droit de 16 px utilise le SVG Chevron_right fourni, prioritaire sur la planche pour outline et compact ; logos conservés.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `name` | any | `—` |
| `size` | any | `24` |
| `label` | string | `—` |
| `variant` | any | `outline` |

**Examples:**

_Logo Wero_
```tsx
<AppIcon name="wero" size={48} label="Wero" />
```

_Pictogramme vectorisé_
```tsx
<AppIcon name="bell" variant="flattened" size={32} />
```

_Chevron des tuiles fourni_
```tsx
<AppIcon name="chevron-right" variant="compact" size={16} />
```

_Flèche Wero_
```tsx
<AppIcon name="arrow-down" size={32} />
```

**Avoid:**

- Ne pas recolorer ni épaissir les lettres des logos de marque.
- Ne pas utiliser de taille hors 16, 24, 32, 48 et 64.
- Ne pas redessiner les tracés de la planche ni synthétiser une taille absente.
- Ne pas confondre flattened et un état sélectionné.
- Ne pas reconstruire ni agrandir Chevron_right.svg : son tracé fourni est utilisé uniquement à 16 px.
- Les flèches Wero arrow-down/arrow-up sont fournies uniquement en zone 32 px : ne pas agrandir ni régénérer leurs tracés 17 × 20 px.

### AvenirIcon

```ts
import { AvenirIcon } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Références Avenir à revoir : quatre dessins Virements reconstitués, six pictogrammes Contact extraits du SVG fourni et le pictogramme Prélèvements (direct-debit) fourni tel quel, distincts des pictogrammes App officiels.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `name` | any | `—` |
| `size` | any | `32` |
| `label` | string | `—` |

**Examples:**

_Virement International_
```tsx
<AvenirIcon name="international" size={32} />
```

_Messagerie Contact_
```tsx
<AvenirIcon name="contact-message" size={32} />
```

**Avoid:**

- Ne pas présenter ces reconstitutions comme des SVG officiels fournis.
- Ne pas afficher les mentions de révision dans le proto Virements : elles appartiennent à la galerie.
- Ne pas inventer de tailles autres que 32 px.
- Ne pas confondre les dessins Contact extraits du SVG avec les reconstitutions Virements.

### LibAppDrawer

```ts
import { LibAppDrawer } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Panneau bas pour une tâche ciblée ; collapsedContent fournit un aperçu persistant lorsqu’il est fermé. Les deux états utilisent l’ombre dédiée du drawer.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `onClose` | function | `—` |
| `title` | string | `—` |
| `showTitle` | boolean | `true` |
| `showHandle` | boolean | `true` |
| `showCloseButton` | boolean | `true` |
| `children` | any | `—` |
| `className` | string | `—` |
| `collapsedContent` | any | `—` |
| `trapFocus` | boolean | `true` |

**Examples:**

_Informations légales_
```tsx
<LibAppDrawer open={open} onClose={() => setOpen(false)} title="Informations légales"><p>Informations et liens légaux</p></LibAppDrawer>
```

**Avoid:**

- Ne pas remplacer l’ombre du drawer par celle des tuiles ou bannières.
- Ne pas rogner l’ombre avec un conteneur intermédiaire masquant les débordements.
- Ne pas superposer deux drawers ouverts.

### LibappAmountTile

```ts
import { LibappAmountTile } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `type` | details · progress | `details` |
| `title` | string | `—` |
| `amount` | string | `—` |
| `subtitle` | string | `—` |
| `detailsIntro` | string | `Dont :` |
| `detailsList` | any | `—` |
| `progressValue` | number | `50` |
| `progressLabel` | string | `Utilisé` |
| `actionLabel` | string | `Augmenter` |
| `onAction` | function | `—` |
| `className` | string | `—` |

### LibappAppTour

```ts
import { LibappAppTour } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `title` | string | `—` |
| `description` | string | `—` |
| `illustration` | any | `—` |
| `primaryLabel` | string | `—` |
| `secondaryLabel` | string | `—` |
| `onPrimaryClick` | function | `—` |
| `onSecondaryClick` | function | `—` |
| `onClose` | function | `—` |
| `className` | string | `—` |
| `trapFocus` | boolean | `true` |

### LibappButton

```ts
import { LibappButton } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

### LibappButtonAction

```ts
import { LibappButtonAction } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `icon` | any | `—` |

### LibappButtonIcon

```ts
import { LibappButtonIcon } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `icon` | any | `—` |
| `variantStyle` | Primary · Secondary · Tertiary | `Primary` |
| `showFocus` | boolean | `false` |
| `label` | string | `—` |

### LibappButtonLink

```ts
import { LibappButtonLink } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `statusIcon` | Inactive · Left · Right | `Inactive` |
| `theme` | Default · Dark | `Default` |
| `icon` | any | `—` |
| `iconType` | pictogram · arrow | `pictogram` |

### LibappCBDetail

```ts
import { LibappCBDetail } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `lastFourDigits` | string | `6773` |
| `holderName` | string | `Dominique FAVRE` |
| `network` | VISA · Mastercard | `VISA` |
| `cardType` | any | `—` |
| `onChangeCard` | function | `—` |
| `onAddOption` | function | `—` |
| `className` | string | `—` |

### LibappCarousseldot

```ts
import { LibappCarousseldot } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `totalItems` | number | `—` |
| `activeIndex` | number | `—` |
| `onSelect` | function | `—` |
| `ariaLabel` | string | `Pagination du carrousel` |
| `getDotAriaLabel` | function | `—` |
| `className` | string | `—` |

### LibappCheckbox

```ts
import { LibappCheckbox } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `id` | string | `—` |
| `label` | string | `—` |
| `checked` | boolean | `—` |
| `onChange` | function | `—` |
| `disabled` | boolean | `false` |
| `errorMessage` | string | `—` |
| `className` | string | `—` |

### LibappFieldInfo

```ts
import { LibappFieldInfo } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Déclencheur partagé d’aide contextuelle, composé par les champs : pictogramme gris centré dans sa zone cliquable.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `children` | any | `—` |

**Examples:**

_Aide contextuelle_
```tsx
<LibappFieldInfo label="Montant">Montant hors frais de notaire.</LibappFieldInfo>
```

**Avoid:**

- Ne pas remplacer le libellé ou une erreur par l’info-bulle.
- Ne pas afficher une icône info décorative sans aide accessible.

### LibappGroupTile

```ts
import { LibappGroupTile } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Liste de 2 à 7 entrées dans une carte avec séparateurs et chevrons officiels de 16 px. visualVariant="plain" affiche les pictogrammes source de 24 × 24 px sans fond pour le Profil ; surface conserve les pictogrammes de 32 px.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `items` | any | `—` |
| `showVisual` | boolean | `true` |
| `showText` | boolean | `true` |
| `visualVariant` | surface · plain | `surface` |
| `className` | string | `—` |

**Examples:**

_Profil_
```tsx
<LibappGroupTile visualVariant="plain" showText={false} items={profileItems} aria-label="Profil" />
```

**Avoid:**

- Ne pas réduire par CSS le dessin de chevron de 24 px : utiliser size={16}.
- Ne pas supprimer le fond des visuels des autres usages : surface reste la valeur par défaut.

### LibappHeader

```ts
import { LibappHeader } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

En-tête mobile du kit ; utiliser preconnection pour la jauge avant connexion, avec la composition SG officielle sur fond blanc.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | home-tabs · search-actions · logout-only · back-only · overlap · surface · preconnection · preconnection-actions | `search-actions` |
| `title` | string | `Titre` |
| `tabs` | any | `—` |
| `activeTab` | string | `Comptes` |
| `collapsed` | boolean | `false` |
| `onTabChange` | function | `—` |
| `onBack` | function | `—` |
| `onSearch` | function | `—` |
| `onMore` | function | `—` |
| `onContact` | function | `—` |
| `onNotifications` | function | `—` |
| `onLogout` | function | `—` |
| `illustration` | any | `—` |
| `logo` | any | `—` |
| `onInfo` | function | `—` |
| `notificationCount` | number | `0` |
| `className` | string | `—` |

**Examples:**

_Jauge avant connexion_
```tsx
<LibappHeader variant="preconnection" />
```

_Détail avec recherche_
```tsx
<LibappHeader variant="search-actions" title="Mes comptes" onBack={goBack} onSearch={openSearch} onMore={openMenu} />
```

_Profil avec retour seul_
```tsx
<LibappHeader variant="back-only" title="Profil" onBack={openMenu} />
```

**Avoid:**

- Ne pas reconstruire le logo SG à partir de texte ou de formes approximatives.
- Ne pas ajouter un titre, des onglets ou des actions dans la variante preconnection.
- Ne pas présenter la barre de statut illustrative comme des données réelles du téléphone.

### LibappHomeIndicator

```ts
import { LibappHomeIndicator } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `tone` | dark · light | `dark` |

### LibappInput

```ts
import { LibappInput } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Champ de saisie ; fournir infoText pour une aide optionnelle à côté du libellé. labelPresentation="hidden" conserve le libellé accessible quand un titre visible pose déjà la question ; inputMode configure le clavier du navigateur. L’état Valid affiche une coche verte cerclée ; le parent fournit cet état après validation métier.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `Diminuer` |
| `labelPresentation` | visible · hidden | `visible` |
| `inputMode` | any | `—` |
| `autoComplete` | string | `—` |
| `value` | string | `—` |
| `onChange` | function | `—` |
| `placeholder` | string | `Placeholder` |
| `inputStyle` | Field · Search · Quantity · Password · Inputs transfert · Inputs price · Inputs Action | `Field` |
| `state` | Default · Disabled · Filled · Focus · Hover · Error · Helper · ReadOnly · Valid · Textarea · Show | `Default` |
| `currency` | string | `€` |
| `showCurrency` | boolean | `false` |
| `prefix` | string | `—` |
| `helperText` | string | `—` |
| `errorMessage` | string | `—` |
| `maxLength` | number | `100` |
| `onSearchAction` | function | `—` |
| `onInfoClick` | function | `—` |
| `infoText` | string | `—` |
| `className` | string | `—` |

**Examples:**

_Aide contextuelle_
```tsx
<LibappInput label="Montant" value="" onChange={setValue} infoText="Montant hors frais de notaire." />
```

_Identifiant numérique_
```tsx
<LibappInput label="Quel est votre identifiant ?" labelPresentation="hidden" inputMode="numeric" value={identifier} onChange={setIdentifier} placeholder="" />
```

_Saisie validée_
```tsx
<LibappInput label="Identifiant" value="12345678" onChange={setIdentifier} state="Valid" maxLength={8} inputMode="numeric" />
```

**Avoid:**

- Ne pas remplacer le libellé ou une erreur par l’info-bulle.
- Ne pas afficher une icône info décorative sans aide accessible.
- Ne pas masquer le libellé sans fournir sa question visible dans l’écran.
- Ne pas afficher Valid avant la validation métier du parent ; ne pas imposer huit chiffres à tous les champs.

### LibappJauge

```ts
import { LibappJauge } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Jauge Bienvenue réservée au premier écran avant connexion, avec montant masquable et progression du seuil configuré.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `value` | number | `—` |
| `amount` | string | `—` |
| `title` | string | `Bienvenue` |
| `caption` | string | `—` |
| `label` | string | `Seuil du compte` |
| `hidden` | boolean | `false` |
| `onToggleHidden` | function | `—` |
| `className` | string | `—` |

**Examples:**

_Solde avant connexion_
```tsx
<LibappJauge value={56} amount="2 345,56 €" hidden={hidden} onToggleHidden={() => setHidden(!hidden)} />
```

**Avoid:**

- Ne pas recomposer le montant et le titre autour d’un arc nu.
- Ne pas utiliser la jauge sur un autre écran sans validation DCX.

### LibappMessageInfo

```ts
import { LibappMessageInfo } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Information contextuelle en version Info unique. Le titre, les liens et la fermeture sont facultatifs ; tous les contenus restent dans le même encart bleu, alignés à droite de l’icône. Liens en 14 px, croix officielle de 16 px dans une cible de 24 px limitée à la première rangée pour préserver la largeur dessous.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `message` | string | `—` |
| `title` | string | `—` |
| `links` | any | `—` |
| `onDismiss` | function | `—` |
| `dismissLabel` | string | `Fermer l'information` |

**Examples:**

_Rubriques déplacées avec lien_
```tsx
<LibappMessageInfo title="Rubriques déplacées" message="Découvrez où elles se trouvent désormais" links={[{ label: "Retrouver Wero", onClick: openWero }]} onDismiss={dismissInfo} />
```

**Avoid:**

- Ne pas ajouter de statuts succès, avertissement, danger ou neutre.
- Ne pas placer les liens à l’extérieur du fond bleu ni tronquer leurs libellés.
- Ne pas créer un composant parallèle pour la version avec titre et liens.

### LibappModal

```ts
import { LibappModal } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `onClose` | function | `—` |
| `title` | string | `—` |
| `description` | string | `—` |
| `illustration` | any | `—` |
| `showCloseButton` | boolean | `true` |
| `align` | center · left | `center` |
| `primaryAction` | any | `—` |
| `secondaryAction` | any | `—` |
| `children` | any | `—` |
| `className` | string | `—` |
| `trapFocus` | boolean | `true` |

### LibappOptionCard

```ts
import { LibappOptionCard } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `title` | string | `—` |
| `status` | Non souscrit · Actif | `—` |
| `imageSrc` | string | `—` |
| `showInfo` | boolean | `false` |
| `onInfoClick` | function | `—` |
| `onAction` | function | `—` |
| `className` | string | `—` |

### LibappProfileCard

```ts
import { LibappProfileCard } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Carte réutilisable du profil dans le Menu : identité navigable, avatar officiel et dernière connexion sous un séparateur. Reprend les styles de texte GroupTile sans troncature.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `name` | string | `user` |
| `subtitle` | string | `—` |
| `lastConnection` | string | `—` |
| `lastConnectionLabel` | string | `Dernière connexion\u00a0:` |
| `children` | any | `—` |

**Examples:**

_Profil du Menu_
```tsx
<LibappProfileCard name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" onClick={openProfile} />
```

**Avoid:**

- Ne pas dupliquer la carte dans les adaptations de maquettes ni la signaler Manquant.
- Ne pas tronquer le nom ou le sous-titre.
- Ne pas agrandir le chevron officiel ni modifier les proportions de l’avatar.

### LibappProgressBar

```ts
import { LibappProgressBar } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `value` | number | `—` |
| `label` | string | `Label` |
| `showPercentage` | boolean | `true` |
| `className` | string | `—` |

### LibappProgressStep

```ts
import { LibappProgressStep } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Barre de progression des parcours mobiles ; compteur à droite avec numéro courant Bold et /total Regular.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `totalSteps` | any | `3` |
| `currentStep` | number | `—` |
| `currentStepProgress` | number | `50` |
| `stepTitle` | string | `Étape 1` |
| `showTitleStep` | boolean | `true` |

**Examples:**

_Première étape_
```tsx
<LibappProgressStep totalSteps={3} currentStep={1} stepTitle="Projet" />
```

**Avoid:**

- Ne pas mettre le total ni le séparateur en gras.
- Ne pas confondre le titre du simulateur avec le numéro du compteur.

### LibappQuickaccess

```ts
import { LibappQuickaccess } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `icon` | any | `—` |
| `onClick` | function | `—` |
| `className` | string | `—` |

### LibappRevive

```ts
import { LibappRevive } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Bannière publicitaire ciblée, variantes A/B/C. Hauteur fixe 136 px dans tous les usages ; largeur 316 px à l’accueil et pleine largeur sur Connexion ou Carte bancaire. Statut Prochain — bientôt développé : ce composant ne sera pas développé immédiatement.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `placement` | any | `accueil` |
| `visualSrc` | string | `—` |
| `tag` | string | `—` |
| `title` | string | `—` |
| `highlight` | string | `—` |
| `subtitle` | string | `—` |
| `legal` | string | `—` |
| `cta` | string | `—` |
| `onAction` | function | `—` |
| `onDismiss` | function | `—` |
| `dismissLabel` | string | `—` |

**Examples:**

_Offre à l’accueil_
```tsx
<LibappRevive title="Protégez votre famille" tag="Assurance" legal="Offre soumise à conditions." onDismiss={dismissOffer} />
```

_Connexion_
```tsx
<LibappRevive placement="connexion" visualSrc={visualUrl} title="Payez avec votre mobile" subtitle="Activez Apple Pay" cta="Activer" onAction={activate} />
```

**Avoid:**

- Ne pas remplacer la hauteur fixe par une hauteur minimale extensible.
- Ne pas afficher de bouton avec un tag ou une mention légale.
- Ne pas confondre cette bannière avec Les offres du moment, dont la hauteur dédiée reste 76 px.

### LibappReviveHome

```ts
import { LibappReviveHome } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Notification d’alerting uniquement, dans le carrousel partagé avec les bannières LibappRevive. Date, compte et fermeture obligatoires ; modèle unique signalé Prochain. Format fixe 316 × 136 px, hauteur identique aux bannières Revive. Statut Prochain — bientôt développé : ce composant ne sera pas développé immédiatement.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `title` | string | `—` |
| `info` | string | `—` |
| `date` | string | `—` |
| `icon` | any | `—` |
| `onClick` | function | `—` |
| `onDismiss` | function | `—` |
| `dismissLabel` | string | `Fermer la notification` |

**Examples:**

_Virement instantané_
```tsx
<LibappReviveHome date="3 décembre 2026" info="Compte N°0385 76543 7632" title="Vous avez reçu un virement instantané" onDismiss={dismissAlert} />
```

**Avoid:**

- Ne pas créer de variantes compacte ou éditoriale, avec image, sans date, avec tag ou sans croix.
- Ne pas ajouter de pastilles ni dépasser cinq tuiles dans le carrousel partagé.
- Ne pas couper les ombres des tuiles.
- Ne pas agrandir la carte ou réserver un retrait intérieur au cadre de statut du carrousel.

### LibappReviveHomeOffers

```ts
import { LibappReviveHomeOffers } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

 Statut Prochain — bientôt développé : ce composant ne sera pas développé immédiatement.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | banner · offer | `banner` |
| `title` | string | `Les offres du moment` |
| `highlight` | string | `Les offres` |
| `subtitle` | string | `Découvrez vos avantages` |
| `ctaLabel` | string | `J'en profite` |
| `onAction` | function | `—` |
| `onDismiss` | function | `—` |
| `dismissLabel` | string | `Fermer les offres du moment` |

### LibappSearchbar

```ts
import { LibappSearchbar } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Recherche sur fond blanc ou dans un header rouge, avec titre facultatif hors header. Les actions circulaires de 32 px sont espacées de 8 px ; la croix d’effacement est gris clair et sans contour.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `value` | string | `—` |
| `onChange` | function | `—` |
| `onSubmit` | function | `—` |
| `onClear` | function | `—` |
| `placeholder` | string | `Rechercher une opération` |
| `label` | string | `Effacer la recherche` |
| `infoText` | string | `—` |
| `required` | boolean | `false` |
| `errorMessage` | string | `—` |
| `state` | default · error · disabled | `default` |
| `context` | standalone · header | `standalone` |
| `className` | string | `—` |

**Examples:**

_Sur fond blanc, sans titre_
```tsx
<LibappSearchbar value={query} onChange={setQuery} placeholder="Rechercher une opération" />
```

_Dans un header rouge_
```tsx
<LibappSearchbar context="header" label="Recherche" value={query} onChange={setQuery} />
```

_Titre et aide facultatifs_
```tsx
<LibappSearchbar label="Recherche" value={query} onChange={setQuery} infoText="Recherche par bénéficiaire ou montant." />
```

**Avoid:**

- Ne pas afficher de titre ou d’aide dans un header.
- Ne pas ajouter de contour à la croix ni utiliser une autre dimension que 32 × 32 px pour les actions.
- Ne pas appliquer la règle du bouton pleine hauteur des champs Input à Searchbar.

### LibappSecretcode

```ts
import { LibappSecretcode } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `length` | number | `6` |
| `filledCount` | number | `—` |
| `onDelete` | function | `—` |
| `state` | default · error | `default` |
| `errorMessage` | string | `—` |

### LibappStatusBar

```ts
import { LibappStatusBar } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `tone` | light · dark | `light` |

### LibappTabbar

```ts
import { LibappTabbar } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | authenticated · simulator | `authenticated` |
| `activeTab` | accueil · virements · cartes · sobot · menu · contact · autres | `—` |
| `onTabChange` | function | `—` |
| `badges` | any | `—` |
| `assistantConversation` | boolean | `false` |
| `className` | string | `—` |

### LibappTabs

```ts
import { LibappTabs } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `color` | white · black | `black` |
| `tabs` | any | `—` |
| `activeTab` | string | `—` |
| `onTabChange` | function | `—` |

### LibappTile

```ts
import { LibappTile } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Tuile de compte ou d’opération sans pictogramme ni espace réservé à gauche. SoBot utilise le pictogramme officiel chat ; Tile Avatar conserve ses initiales. Simple est la tuile navigable de 54 px, sans avatar ni montant, par exemple Informations légales. SoBot accepte visualVariant="plain" pour un pictogramme de 32 px sans fond, comme sur Contact.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `type` | Simple · CompteDetail · CompteDetail À venir · Tile Avatar · SoBot | `CompteDetail` |
| `title` | string | `—` |
| `subtitle` | string | `—` |
| `amount` | string | `—` |
| `amountTone` | default · positive | `default` |
| `avatarInitials` | string | `AZ` |
| `leadingIcon` | any | `—` |
| `visualVariant` | surface · plain | `surface` |
| `trailingIcon` | any | `—` |
| `onClick` | function | `—` |
| `className` | string | `—` |

**Examples:**

_Opération bancaire_
```tsx
<LibappTile type="CompteDetail" title="Cotisation annuelle" subtitle="Visa Premier" amount="-46,65 €" />
```

_Assistance_
```tsx
<LibappTile type="SoBot" title="Posez-moi une question" onClick={openAssistant} />
```

_Informations légales_
```tsx
<LibappTile type="Simple" title="Informations légales" onClick={openLegal} />
```

_Assistant Contact_
```tsx
<LibappTile type="SoBot" visualVariant="plain" title="Posez-moi une question" leadingIcon={<AvenirIcon name="contact-assistant" />} onClick={openAssistant} />
```

**Avoid:**

- Ne pas ajouter de pictogramme aux variantes CompteDetail et CompteDetail Disabled.
- Ne pas remplacer le pictogramme officiel chat par un dessin générique.

### LibappTitle

```ts
import { LibappTitle } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `title` | string | `—` |
| `size` | H1 · H2 | `H1` |
| `onDotsClick` | function | `—` |
| `className` | string | `—` |

### LibappToaster

```ts
import { LibappToaster } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Notification temporaire avec fermeture. Info est le statut par défaut, identique à l’exemple Info du catalogue.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `message` | string | `—` |
| `status` | neutral · info · success · warning · danger | `info` |
| `duration` | number | `5000` |
| `onClose` | function | `—` |
| `className` | string | `—` |

**Examples:**

_Information_
```tsx
<LibappToaster open={visible} message="Documents : écran non fourni." onClose={close} />
```

**Avoid:**

- Ne pas utiliser Neutral par défaut à la place d’Info.
- Ne pas recouvrir la navigation basse.

### LibappWidget

```ts
import { LibappWidget } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Regroupe un univers de l’accueil. Wero conserve sa carte blanche sans contour, son carré jaune et trois actions avec libellés. Le logo officiel Wero est intégré par défaut, avec service.visual prioritaire.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `type` | Epargne · Credit · Compte · Assurance · Carbo · Bourse · Banxup · Synoe · Mandats · Patrimoine · Cashback · Wero | `button` |
| `title` | string | `—` |
| `onDotsClick` | function | `—` |
| `account` | any | `—` |
| `cards` | any | `—` |
| `service` | any | `—` |
| `cashback` | function | `—` |
| `actions` | any | `—` |
| `className` | string | `h-[var(--widget-border-width)] w-full bg-[var(--widget-divider)]` |

**Examples:**

_Paiement mobile_
```tsx
<LibappWidget type="Wero" title="Paiement mobile" service={{label: "Accéder au service", onClick: openWero}} actions={weroActions} />
```

_Flèches Wero fournies_
```tsx
<LibappWidget type="Wero" title="Paiement mobile" service={{ label: "Accéder au service" }} actions={[{ label: "Demander", icon: <AppIcon name="arrow-down" size={32} /> }, { label: "QR code", icon: <AppIcon name="qr-code-scan" size={32} /> }, { label: "Envoyer", icon: <AppIcon name="arrow-up" size={32} />, primary: true }]} />
```

**Avoid:**

- Ne pas remplacer le logo Wero par du texte ni les flèches simples par un avion ou un téléchargement avec bac.
- Ne pas modifier les autres variantes pour corriger Wero.

### TabbarIcon

```ts
import { TabbarIcon } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `name` | home · transfers · cards · sg-ia · menu · contact | `—` |
| `selected` | boolean | `—` |

### Tag

```ts
import { Tag } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `variant` | highlight · neutral | `neutral` |

### Tooltips

```ts
import { Tooltips } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Bulle de visite guidée avec titre, description facultative, compteur et action ; omettre la description pour une étape de localisation concise. La flèche accepte un décalage en pourcentage sur chacun des quatre bords, avec protection des coins.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `title` | string | `—` |
| `description` | string | `—` |
| `step` | number | `1` |
| `totalSteps` | number | `—` |
| `ctaLabel` | string | `—` |
| `position` | Top · Bottom · Left · Right | `Bottom` |
| `arrowOffset` | number | `50` |
| `onNext` | function | `—` |
| `onClose` | function | `—` |

**Examples:**

_Étape Wero sans description_
```tsx
<Tooltips title="Wero sur votre accueil" step={1} totalSteps={2} onNext={next} onClose={close} />
```

_Localiser les prélèvements avec une flèche décalée_
```tsx
<Tooltips title="Retrouvez vos prélèvements ici" position="Top" arrowOffset={85} ctaLabel="Fermer" onNext={close} onClose={close} />
```

**Avoid:**

- Ne pas ajouter un paragraphe vide pour espacer la bulle.
- Ne pas afficher plusieurs bulles simultanément.
- Ne pas corriger la flèche par des surcharges CSS dans les pages ; utiliser arrowOffset ou son alignement automatique.

### TooltipsSpotlight

```ts
import { TooltipsSpotlight } from "@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff"
```

Compose Tooltips et une vraie découpe interactive par cible ; additionalTargetRefs permet de guider vers plusieurs rubriques, et spotlightMode=grouped les réunit dans un cadre unique. Activer viewportBounded sur une page longue, et dismissOnBackdrop uniquement si la visite se ferme au toucher ailleurs. La flèche pointe automatiquement vers la cible après ajustement aux limites du cadre.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `targetRef` | any | `—` |
| `additionalTargetRefs` | any | `—` |
| `spotlightMode` | separate · grouped | `separate` |
| `containerRef` | any | `—` |
| `dismissOnBackdrop` | boolean | `false` |
| `viewportBounded` | boolean | `false` |
| `onClose` | function | `—` |

**Examples:**

_Localiser Wero dans une page longue_
```tsx
<TooltipsSpotlight open={open} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Wero sur votre accueil" step={1} totalSteps={2} onNext={next} onClose={close} />
```

_Localiser deux rubriques dans Contact_
```tsx
<TooltipsSpotlight open={open} targetRef={complaintRef} additionalTargetRefs={extraTargets} spotlightMode="grouped" containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez dans contact vos rubriques" position="Bottom" ctaLabel="Fermer" onNext={close} onClose={close} />
```

_Localiser les prélèvements avec une flèche décalée_
```tsx
<TooltipsSpotlight open={open} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez vos prélèvements ici" position="Top" ctaLabel="Fermer" onNext={close} onClose={close} />
```

**Avoid:**

- Ne pas simuler la découpe avec une copie opaque de la cible.
- Ne pas superposer les zones de cibles ni éclairer tout un groupe pour une seule entrée.
- Ne pas englober des actions non concernées entre les cibles du mode grouped.
- Ne pas déclencher une action sous le voile lors de sa fermeture.
- Ne pas corriger la flèche par des surcharges CSS dans les pages ; utiliser arrowOffset ou son alignement automatique.

