import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");
const read = (file: string) => readFileSync(path.join(root, file), "utf8");

describe("Navigation du portail App UI Kit", () => {
  it("propose exactement les deux entrées demandées sur l’accueil", () => {
    const source = read("src/routes/index.tsx");

    expect(source).toContain('to="/maquettes"');
    expect(source).toContain('to="/kit-ui-app"');
    expect(source).not.toContain('to="/notice"');
    expect(source).not.toContain('to="/icones"');
    expect(source).not.toContain('to="/composants"');
  });

  it("utilise des pictogrammes noirs sur les deux entrées et les vignettes de l’accueil", () => {
    const source = read("src/routes/index.tsx");

    expect(source).not.toContain("--color-icon-brand-default");
    expect(source.match(/--color-icon-primary/g)).toHaveLength(4);
  });

  it("regroupe la notice, les icônes et les composants dans le Kit UI App", () => {
    const source = read("src/routes/kit-ui-app.tsx");

    expect(source).toContain('to: "/notice"');
    expect(source).toContain('to: "/icones"');
    expect(source).toContain('to: "/composants"');
  });

  it.each(["notice", "icones", "composants"])("relie %s au sommaire du Kit UI App", (route) => {
    const source = read(`src/routes/${route}.tsx`);

    expect(source).toContain('to="/kit-ui-app"');
    expect(source).toContain("Kit UI App");
  });
});
