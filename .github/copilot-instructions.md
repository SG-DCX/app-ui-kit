# Copilot instructions

This project is the **SG DS App / LibApp** design-system kit (Société Générale mobile).

Before any UI work, read in order:

1. `AGENTS.md` — project rules.
2. `docs/design-system/LOVABLE_KNOWLEDGE.md` — master instructions.
3. `docs/design-system/DESIGN_SYSTEM.md` — overview and screen assembly rules.
4. `docs/design-system/<Component>.md` — the sheet for the component in play.

Hard rules:

- Build screens only from the 31 components in `src/components/ui/Libapp*.tsx`, `LibAppDrawer.tsx`, `Tag.tsx`, `Tooltips.tsx`.
- Style only with CSS variables from `src/tokens.css` (W3C source: `src/tokens.w3c.json`). Never write a hex colour in a component or page.
- Mobile frame: 390px wide, centered on desktop.

- Current DCX visual rules (background, Revive banners, Quickaccess, GroupTile, account widget): see "Règles DCX en vigueur" in `docs/design-system/DESIGN_SYSTEM.md`.
