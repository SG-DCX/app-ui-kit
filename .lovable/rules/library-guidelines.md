# App-UI-kit — Guidelines

## Components

The design system exports these components — import them from `@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff` and compose them before building anything from scratch:

`AppIcon`, `AvenirIcon`, `LibAppDrawer`, `LibappAmountTile`, `LibappAppTour`, `LibappButtonAction`, `LibappButtonIcon`, `LibappButtonLink`, `LibappButton`, `LibappCBDetail`, `LibappCarousseldot`, `LibappCheckbox`, `LibappFieldInfo`, `LibappGroupTile`, `LibappHeader`, `LibappHomeIndicator`, `LibappInput`, `LibappJauge`, `LibappMessageInfo`, `LibappModal`, `LibappOptionCard`, `LibappProfileCard`, `LibappProgressBar`, `LibappProgressStep`, `LibappQuickaccess`, `LibappReviveHomeOffers`, `LibappReviveHome`, `LibappRevive`, `LibappSearchbar`, `LibappSecretcode`, `LibappStatusBar`, `LibappTabbar`, `LibappTabs`, `LibappTile`, `LibappTitle`, `LibappToaster`, `LibappWidget`, `TabbarIcon`, `Tag`, `TooltipsSpotlight`, `Tooltips`

Per-component details (import stanzas, props, variants, examples) live in `.lovable/rules/libraries/{slug}/components.md` — on disk, not auto-loaded. Read that file or the component source when the name alone isn't enough.

## Theme Files

The design system's theme is delivered through the following files. The author's original source files carry the full wiring the design system needs — variable declarations, framework-specific directives, provider objects, etc. — and are the canonical import target.

- `@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff/tokens.css` (source — preferred import)
- `@ws-1ee44be9fce4cbd23946/1dd7709a-ddeb-419d-baeb-31eebee1f8ff/dist/tokens.css` (auto-generated flat list of CSS custom properties — a raw-values fallback only; does NOT carry framework-specific wiring that the source files above provide)

