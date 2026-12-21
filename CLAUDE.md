# CLAUDE.md

This project is the **SG DS App / LibApp** design-system kit (Société Générale mobile).

Before any UI work, read these files in order:

1. `AGENTS.md` — project rules (the entry point for every assistant).
2. `docs/design-system/LOVABLE_KNOWLEDGE.md` — master instructions for the mobile kit.
3. `docs/design-system/DESIGN_SYSTEM.md` — overview and screen assembly rules.
4. `docs/design-system/<Component>.md` — the sheet for the component you are about to use or change.

Hard rules:

- Build screens only from the 32 components in `src/components/ui/Libapp*.tsx`, `LibAppDrawer.tsx`, `Tag.tsx`, `Tooltips.tsx`.
- Style only with CSS variables from `src/tokens.css` (W3C source: `src/tokens.w3c.json`). Never write a hex colour in a component or page.
- Mobile frame: 390px wide, centered on desktop.

- Current DCX visual rules (background, Revive banners, Quickaccess, GroupTile, LibappWidget, SemiBold button labels): see "Règles DCX en vigueur" in `docs/design-system/DESIGN_SYSTEM.md`.

- Cross-project mobile rules (no disabled buttons, validation button above the keyboard, toasters, empty/loading/error states, RAAM 1.1 accessibility) live in the workspace skill `ctx-app-mobile`; "Règles générales app mobile & accessibilité RAAM 1.1" in `docs/design-system/DESIGN_SYSTEM.md` keeps only their kit-specific application. Minimum touch target: 24 × 24 px everywhere.
