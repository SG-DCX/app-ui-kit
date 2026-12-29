import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
const css = readFileSync("src/tokens.css", "utf8");
describe("tuiles : radius 8 px et ombre portée, sans contour", () => {
  it("tokens à 8 px avec ombre élevée", () => {
    expect(css).toMatch(/--grouptile-radius:\s*var\(--primitive-dimension-8\);/);
    expect(css).toMatch(/--tile-radius:\s*var\(--primitive-dimension-8\);/);
    expect(css).toMatch(/--grouptile-shadow:\s*var\(--shadow-elevated\);/);
  });
  it("GroupTile utilise l'ombre et aucun contour", () => {
    const src = readFileSync("src/components/ui/LibappGroupTile.tsx", "utf8");
    expect(src).toContain("shadow-[var(--grouptile-shadow)]");
    expect(src).not.toContain("grouptile-border-color");
  });
  it("Tile par défaut sans contour", () => {
    const src = readFileSync("src/components/ui/LibappTile.tsx", "utf8");
    expect(src).toContain("shadow-[var(--tile-shadow)]");
    expect(src).not.toContain("border border-[var(--color-border-disabled)]");
  });
});
