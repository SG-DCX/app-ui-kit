<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Design system (SG DS App / LibApp)
- Master instructions: `docs/design-system/LOVABLE_KNOWLEDGE.md` (read before any UI work); overview in `docs/design-system/DESIGN_SYSTEM.md`; per-component docs in `docs/design-system/*.md`. Why: kit imported from SG-DCX/socgen-libapp.
- Build screens only from the 32 components in `src/components/ui/Libapp*.tsx`, `LibAppDrawer.tsx`, `Tag.tsx`, `Tooltips.tsx`, `TooltipsSpotlight.tsx`. Why: official DS components plus the requested reusable jauge and guided spotlight.
- Use `LibappJauge` for threshold arcs and `LibAppDrawer.collapsedContent` for persistent bottom previews. Why: share rounded jauge geometry and bottom-sheet placement instead of recreating them in screens.
- Style only with CSS variables from `src/tokens.css` (imported in `src/styles.css`; W3C source `src/tokens.w3c.json`); no hard-coded hex. Why: token-driven theming.
- Mobile frame: 390px wide, centered on desktop. Why: DS reference viewport.
- Home page: cards and notification tiles start 16px below the header, never overlapping it (see `docs/design-system/HomePage_Layout.md`). Why: DCX layout rule.
- Header action icons sit in a 24×24 zone, 24px apart and 16px from the screen edge, via `--header-icon-size` / `--header-icon-gap` / `--header-icon-edge`. Why: DCX spacing rule for header pictograms.
- Use the same `--header-actions-height` row for `home-tabs` and `logout-only`. Why: the logout artwork must not shift when navigating from the expanded Home to Virements or Menu.
- Home notifications use only the alerting template of `LibappReviveHome`, with required date, info and dismiss callback; no version or editorial visual API. Mix it with `LibappRevive` in the swipeable carousel, at 316px per tile and without pagination dots. Keep its next status visible in mockups. Why: one canonical DCX alerting template.
- Reserve shadow gutters inside the notification scroll container, offset by outer margins and matching scroll padding. Why: scrolling clips shadows without gutters; offsets preserve card alignment and header spacing.
- Use `StatusFrame layout="outline"` around carousel alertings, leaving inset as the default elsewhere. Why: preview status annotations must not change the cards' dimensions or alignment.
- Screens rebuilt from DCX mockups live in `src/routes/maquettes/`; any element with no kit component goes through `src/components/screens/Gaps.tsx` and is wrapped in `<Missing name>` (dashed outline + "Manquant" tag). Why: make kit gaps visible to designers.
- Keep active prototype pages and retained pages separate in `src/components/screens/maquette-pages.ts`; the portal opens PROTO_ENTRY directly, while /maquettes lists only retained pages by universe. Why: preserve older work without exposing it in the main app journey.
- Keep the desktop kit return outside the mobile screen in preview-only MobileFrame. Why: preserve app layout without shipping preview controls.
- Native mockup navigation uses `src/components/screens/native-navigation.ts` for kit control callbacks; connection validates only the existing demo code and never creates a real session. Why: keep preview journeys coherent without introducing authentication.
- Grouped navigation uses `LibappGroupTile`; Profil uses its plain visual and Header back-only; single menu entries use Tile Simple. Render chevrons with AppIcon size=16. Why: reuse kit variants and size-specific artwork.
- GroupTile plain visuals use source-sized 24px AppIcons; surface visuals retain their 32px icons in the existing square. Why: Profile pictograms must not inherit the larger Menu artwork scale.
- Tile, GroupTile and Widget use the uploaded `Chevron_right.svg` through `chevron-right` at size 16, without CSS resizing or rotation; AppIcon prioritizes it for outline/compact 16 only. Why: retain the exact supplied tile artwork while preserving historical drawings at other sizes.
- Current DCX visual rules (background #FBFBFB, Revive banners #F1F1FA no border, Quickaccess #F1F1FA, LibappWidget, SemiBold buttons) are listed in the "Règles DCX en vigueur" section of `DESIGN_SYSTEM.md` and `LOVABLE_KNOWLEDGE.md`. Why: single place for designer updates.
- Home sections (accounts, savings, credit, services, cashback, Wero) use `LibappWidget` (doc `docs/design-system/Libapp_Widget.md`, tokens `--widget-*`); current accounts show linked bank cards below in the same card. Deferred cards show their amount; immediate cards show the « Débit immédiat » tag and a right chevron instead. Why: official DCX Libapp_Widget.
- Wero widget actions are `LibappButtonIcon` in its `label` variant (56×56 circle with drop shadow and no border, 32px pictogram, SemiBold 16px caption 8px below, like quickaccess); the visible caption is the accessible name. Why: DCX shows the action name under the icon without using a quickaccess tile.
- Button and action labels are SemiBold (600), never Bold. Why: DCX typography rule.
- Field labels (`LibappInput`, `LibappSearchbar`) are Regular (400) at 16px through `--input-label-font-weight` / `--input-label-font-size`, never SemiBold. Why: DCX typography rule for input labels.
- Searchbar has two contexts: borderless white field on a red header, or grey-outlined field on white with an optional title (never a title in the header). Search and clear actions are 32×32px with 8px gap/insets in a 48px pill; clear is dark on a light-grey borderless circle. The full-height action rule belongs only to LibappInput Search / Inputs Action. Why: DCX Searchbar references.
- Use the 70 official SVGs through `AppIcon` (`src/components/icons/AppIcon.tsx`, doc `docs/design-system/Icones_App.md`, gallery `/icones`) whenever an equivalent exists; monochrome icons inherit `currentColor`, and Carbo/Banxup keep their brand colors; sizes are limited to the per-size files generated by `scripts/generate-app-icons.py`. Why: official DCX icon library supplied by designers.
- Use `TabbarIcon` for the official navigation outline/filled pairs; preserve the existing assistant tab ID while displaying the supplied label. Why: dedicated vector variants preserve the reference artwork without breaking callers.
- Resolve bank-card images by typed `cardType` through `src/assets/cards/catalog.ts` in kit components; store image pointers alongside that catalog and document them in `docs/design-system/Cartes.md`. Why: one shared mapping prevents mismatched illustrations between widgets and card details.
- System switches are an approved exception to the Libapp-only rule: use the shared Radix-based adapter in `Gaps.tsx`, detect the platform after hydration, and default desktop to iOS; document the web/native distinction in `Controles_Systeme.md`. Why: accessible web previews must not claim to embed OS-native widgets.
- Cross-project mobile rules (grid, no disabled buttons, validation button above the keyboard, toasters, empty/loading/error states, RAAM 1.1 accessibility) live in the workspace skill `ctx-app-mobile` and are not copied into the kit docs; "Règles générales app mobile & accessibilité RAAM 1.1" of `DESIGN_SYSTEM.md` and `LOVABLE_KNOWLEDGE.md` keeps only their kit-specific application. Minimum touch target is 24 × 24 px everywhere. Why: one home per rule, no drift between the skill and the kit.
- The visual catalogue `/composants` (`src/routes/composants.tsx`) shows every kit component with all its variants and states; add any new component or variant there. Why: designers check visual conformity in one place.
- Catalogue overlays render open in a framed mobile stage with a replay button. Why: visible without clicking.

- LibappButton: 3 variants, sizes lg/sm, `tone` default/inverse, tertiary needs an icon, fixed sizes only (no width option), labels capped by BUTTON_MAX_CHARS, never truncated. Why: DCX spec; width never follows text.
- Pass a button's pictogram through the `icon` prop (`iconPosition`, `iconType`), never as a child next to the label text. Why: an icon inside the label wraps onto a second line under the text.

- Keep `LibappReviveHomeOffers` edge-to-edge with no corner radius or maximum card width, placing it outside padded screen content. Why: the component must be a banner in every usage, not a card fixed by page overrides.

- Use `LibappButtonLink` for all text links, including a right-side chevron via `statusIcon="Right"` and `AppIcon`; never reintroduce ChevronButton. Why: the official ButtonLink covers this variation with an always-underlined label and neutral default text token.

- Stretch the integrated Search and Inputs Action button across the full input interior height and flush to its right edge, retaining visible focus. Why: the action belongs to the field rather than floating inside it.

- Use the shared `libapp-field-error` theme style and `--field-error-*` tokens for every field error: borderless bubble with a pointer, independent of the input border. Why: all input styles, search and checkbox errors must follow the same accessible visual pattern.

- Fields compose LibappFieldInfo via `infoText`. Why: share accessible touch/keyboard help.

- Keep TabbarIcon outlines optically consistent; preserve filled art and IDs. Why: balanced navigation.
- Every tile (LibappTile, LibappGroupTile) has an 8px radius and drop shadow via `--tile-*` / `--grouptile-*` tokens, never a border. Why: DCX tile rule.
- Component and version statuses (current / to-verify / next) live only in `src/lib/component-status.ts`; wrap screen usages of non-current entries in `StatusFrame` and tell the user. Why: designers must see which elements are unconfirmed or upcoming.
- LibappMessageInfo has one Info version, optional title, typed links and onDismiss, styled via `--messageinfo-*`. Why: match the supplied reference without adding status variants.
- Menu relocation information passes its title and links to MessageInfo, which composes ButtonLink inside its blue frame. Why: reuse the kit and keep all content together without a Missing wrapper.
- `Tag` has only the two native variants `highlight` and `neutral`; no stroke, colour or close options. Why: DCX native app tags.
- Export kit components from src/index.ts. Why: stable imports for library consumers.
- Use LibappProfileCard for the Menu identity and last-connection card; keep preview Gaps free of duplicate profile implementations. Why: attached libraries must inherit the reusable card and its theme, not preview-only code.
- Headers include LibappStatusBar; tab bars and drawers include LibappHomeIndicator. Why: the fold line depends on iOS system bars.
- Monochrome pictograms use --color-icon-primary, never the brand red; only logos, status icons and selected tab art keep their colours. Why: DCX icon colour rule.

- Revive ads use `LibappRevive` with rules in `src/lib/revive-rules.ts`; the home carousel mixes notifications and Revive and caps at 5 tiles. Why: one source for variant, limit and spacing rules.
- Keep the home shortcut section a full-width surface band using existing surface and page tokens; resolve its pictograms through AppIcon and mark unavailable artwork with Missing. Why: separate screen composition from reusable shortcut styling without inventing official artwork.
- Scope Wero composition to the existing Widget type and its dedicated tokens; keep Missing artwork callouts in previews only. Why: match the payment reference without changing other Widget types or shipping preview dependencies.
- Extract supplied multi-icon sheets with the source clip bounds and preserve source-sized paths; use the targeted generator only for legacy icons. Why: supplied size-specific artwork must not be redrawn.
- Keep square transfer-menu tiles in preview Gaps under Missing, not in the public barrel. Why: no official square tile variant has been supplied.
- Menu stretches GroupTile within its content column and uses preview-only `Missing layout="outline"`. Why: diagnostic frames must not change card alignment or width.

- Keep individually supplied Wero arrows at their original 17×20 geometry, centered in the 32px AppIcon slot; expose no synthetic sizes. Why: preserve designer artwork in consumers and Wero actions.

- Keep reconstructed Avenir icon artwork and provenance in the separate AvenirIcon module, shared by the icon gallery and Virements; only the gallery displays review annotations. Why: consumers must not mistake reconstructions for official App artwork.
