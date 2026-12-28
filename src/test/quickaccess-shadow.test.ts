import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const css = readFileSync("src/tokens.css", "utf8");
const w3c = JSON.parse(readFileSync("src/tokens.w3c.json", "utf8"));
const component = readFileSync("src/components/ui/LibappQuickaccess.tsx", "utf8");

describe("quick access : ombre relevée", () => {
  it("la pastille porte le token d'ombre du kit, pas une ombre Tailwind", () => {
    expect(component).toContain("shadow-[var(--quickaccess-shadow)]");
    expect(component).not.toContain("shadow-sm");
  });

  it("le token quick access pointe sur l'ombre DCX Elevated", () => {
    expect(css).toMatch(/--quickaccess-shadow:\s*var\(--shadow-elevated\);/);
    expect(css).toMatch(/--shadow-elevated:\s*0 2px 4px rgba\(0, 0, 0, 0\.12\);/);
    expect(w3c.component.quickaccess.shadow).toMatchObject({
      $type: "shadow",
      $value: "{semantic.shadow.elevated}",
    });
  });
});

describe("quick access : mesures", () => {
  it("rond 56, picto 32, texte 16 px", () => {
    expect(css).toMatch(/--quickaccess-size:\s*var\(--primitive-dimension-56\);/);
    expect(css).toMatch(/--quickaccess-icon-size:\s*var\(--primitive-dimension-32\);/);
    expect(css).toMatch(/--quickaccess-label-font-size:\s*var\(--primitive-dimension-16\);/);
    expect(component).not.toContain("truncate");
  });
});
