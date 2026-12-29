---
description: "Brand assets shipped by the App-UI-kit design system (logos, icons, illustrations, photography, fonts, videos) with exact import paths. Read before adding any logo, icon, illustration, image, video, or font to the app: use these real assets instead of placeholders, stock photos, or generated images."
---

# App-UI-kit — Assets

These files are copied into `src/design-system/{slug}/assets/` in this project — never generate, placeholder, or substitute an asset that exists here.

Raw files import directly, e.g. `import logo from "@/design-system/{slug}/assets/logos/logo.svg"`.
R2 pointer files (`.asset.json`) are imported as JSON — use the `url` property, e.g. `import hero from "@/design-system/{slug}/assets/hero.png.asset.json"` then `<img src={hero.url} />`.
The full machine-readable catalog lives in this library's `design-system.json` (`assets` array).

## Logos

- `@/design-system/{slug}/assets/logos/Libapp_Logo_SG.svg` (svg)
- `@/design-system/{slug}/assets/logos/LogoWero_-_Maj_4_Juillet.svg` (svg)
- `@/design-system/{slug}/assets/logos/header-preconnection.svg` (svg)
- `@/design-system/{slug}/assets/logos/sg-signature.svg` (svg)

## Icons

- `@/design-system/{slug}/assets/icons/App_Wero.svg` (svg)
- `@/design-system/{slug}/assets/icons/Chevron_right.svg` (svg)
- `@/design-system/{slug}/assets/icons/IA_-_Nouvelle_nav_24x24.svg` (svg)
- `@/design-system/{slug}/assets/icons/Icons.svg` (svg)
- `@/design-system/{slug}/assets/icons/Prelevements.svg` (svg)
- `@/design-system/{slug}/assets/icons/Reco.svg` (svg)
- `@/design-system/{slug}/assets/icons/wero-arrow-down.svg` (svg)
- `@/design-system/{slug}/assets/icons/wero-arrow-up.svg` (svg)

## Photography

- `@/design-system/{slug}/assets/photography/revive-visuel-exemple.jpg.asset.json` (jpg, R2 pointer)

## Fonts

- `@/design-system/{slug}/assets/fonts/montserrat-600.ttf` (ttf)
- `@/design-system/{slug}/assets/fonts/montserrat-700.ttf` (ttf)
- `@/design-system/{slug}/assets/fonts/source-sans-3-400.ttf` (ttf)
- `@/design-system/{slug}/assets/fonts/source-sans-3-600.ttf` (ttf)

## Images

- `@/design-system/{slug}/assets/cards/gold-mastercard.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/mastercard.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/service-eclair-cirrus.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/visa-evolution.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/visa-infinite.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/visa-premier.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/cards/visa.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/notice/maquette-accueil-kit.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/notifications/card-notification.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/notifications/credit-notification.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/notifications/transfer-notification.jpg.asset.json` (jpg, R2 pointer)

