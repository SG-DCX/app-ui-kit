import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { appIconNames } from '@/components/icons/AppIcon';

const root = path.resolve(__dirname, "../..");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");

describe("Fichiers pointeurs des assistants", () => {
  const pointers = ["CLAUDE.md", ".cursorrules", ".github/copilot-instructions.md"];
  it.each(pointers)("%s existe et renvoie vers AGENTS.md", (file) => {
    expect(existsSync(path.join(root, file))).toBe(true);
    expect(read(file)).toContain("AGENTS.md");
  });
  it("AGENTS.md existe", () => {
    expect(existsSync(path.join(root, "AGENTS.md"))).toBe(true);
  });
});

const uiDir = path.join(root, "src/components/ui");
const kitFiles = readdirSync(uiDir).filter(
  (f) => /^Libapp.*\.tsx$/.test(f) || ["LibAppDrawer.tsx", "Tag.tsx", "Tooltips.tsx"].includes(f),
);
const tokensCss = read("src/tokens.css");

describe("Composants du kit et tokens", () => {
  it("charge les fichiers locaux pour la famille principale du token de corps", () => {
    const family = tokensCss.match(/--primitive-font-source-sans:\s*'([^']+)'/)?.[1];
    expect(family).toBe("Source Sans Pro");
    const faces = [...read("src/theme.css").matchAll(/@font-face\s*\{([^}]+)\}/g)]
      .map((match) => match[1] ?? "")
      .filter((face) => face.includes(`font-family: "${family}"`));
    expect(faces).toHaveLength(2);
    for (const weight of [400, 600]) {
      const face = faces.find((entry) => entry.includes(`font-weight: ${weight};`));
      expect(face).toContain(`./assets/fonts/source-sans-3-${weight}.ttf`);
      expect(existsSync(path.join(root, `src/assets/fonts/source-sans-3-${weight}.ttf`))).toBe(true);
    }
  });
  it("contient les 34 composants du kit, dont la carte profil et le bouton d'action, et leur aide de champ partagée", () => {
    expect(kitFiles.filter((file) => !['LibappFieldInfo.tsx','LibappStatusBar.tsx','LibappHomeIndicator.tsx'].includes(file))).toHaveLength(34);
    expect(kitFiles).toContain('LibappProfileCard.tsx');
    expect(kitFiles).toContain('LibappButtonAction.tsx');
    expect(kitFiles).toContain('LibappFieldInfo.tsx');
  });
  it.each(kitFiles)("%s n'utilise aucune couleur hexadécimale en dur", (file) => {
    const hex = readFileSync(path.join(uiDir, file), "utf8").match(/#[0-9a-fA-F]{3,8}\b/g);
    expect(hex ?? []).toEqual([]);
  });
  it.each(kitFiles)("%s n'utilise que des variables définies dans tokens.css", (file) => {
    const used = [...readFileSync(path.join(uiDir, file), "utf8").matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
    const missing = [...new Set(used)].filter((v) => !tokensCss.includes(`${v}:`));
    expect(missing).toEqual([]);
  });
  it("définit l'ombre DCX Elevated/Default et l'applique aux tuiles et bannières Revive", () => {
    expect(tokensCss).toContain("--shadow-elevated: 0 2px 4px rgba(0, 0, 0, 0.12);");
    expect(JSON.parse(read("src/tokens.w3c.json")).semantic.shadow.elevated.$value).toEqual({
      color: { colorSpace: "srgb", components: [0, 0, 0], alpha: 0.12, hex: "#000000" },
      offsetX: { value: 0, unit: "px" },
      offsetY: { value: 2, unit: "px" },
      blur: { value: 4, unit: "px" },
      spread: { value: 0, unit: "px" },
    });
    for (const file of ["LibappReviveHome.tsx", "LibappTile.tsx", "LibappWidget.tsx"]) {
      expect(readFileSync(path.join(uiDir, file), "utf8")).toMatch(/shadow-\[var\(--(shadow-elevated|tile-shadow)\)\]/);
    }
    expect(tokensCss).toContain("--revive-shadow: var(--shadow-elevated);");
    // « Les offres du moment » : ombre sur la carte (offer), jamais sur le bandeau (banner).
    const offers = readFileSync(path.join(uiDir, "LibappReviveHomeOffers.tsx"), "utf8");
    expect(offers.match(/shadow-/g)).toHaveLength(1);
    expect(offers.slice(offers.indexOf('data-variant="banner"'))).not.toContain("shadow-");
  });
  it("met les libellés de champ en Regular 16px", () => {
    expect(tokensCss).toContain("--input-label-font-weight: var(--font-weight-regular);");
    expect(tokensCss).toContain("--input-label-font-size: var(--font-size-16);");
    const w3c = JSON.parse(read("src/tokens.w3c.json"));
    expect(w3c.component.input["label-font-weight"].$value).toBe("{semantic.font-weight.regular}");
    expect(w3c.component.input["label-font-size"].$value).toBe("{semantic.font-size.16}");
    for (const file of ["LibappInput.tsx", "LibappSearchbar.tsx"]) {
      const src = readFileSync(path.join(uiDir, file), "utf8");
      expect(src).toContain("var(--input-label-font-weight)");
      expect(src).toContain("var(--input-label-font-size)");
      expect(src).not.toMatch(/<label[^>]*font-semibold/);
    }
  });
});

const iconDir = path.join(root, "src/components/icons/source");
const iconFiles = readdirSync(iconDir).filter((file) => file.endsWith(".svg")).sort();
const mockupDir = path.join(root, "src/routes/maquettes");
const mockupFiles = readdirSync(mockupDir).filter((file) => file.endsWith(".tsx")).sort();

describe("Bibliothèque officielle d'icônes App", () => {
  it("contient les 73 pictogrammes vectoriels, dont le logo officiel Wero", () => {
    expect(iconFiles).toHaveLength(73);
    for (const file of iconFiles) {
      expect(readFileSync(path.join(iconDir, file), "utf8")).toContain(file === "wero.svg" ? 'viewBox="0 0 48 15"' : 'viewBox="0 0 64 64"');
    }
  });

  it("expose chaque SVG dans AppIcon", () => {
    const component = read("src/components/icons/AppIcon.tsx");
    for (const file of iconFiles) {
      expect(component).toContain(`"${file.replace(".svg", "")}",`);
    }
  });

  it("n'utilise dans les maquettes que l'horloge Lucide documentée comme exception", () => {
    const withLucide = mockupFiles.filter((file) => readFileSync(path.join(mockupDir, file), "utf8").includes("lucide-react"));
    expect(withLucide).toEqual(["simulateur-charges.tsx"]);
    expect(read("src/routes/maquettes/simulateur-charges.tsx")).toContain('import { Clock } from "lucide-react";');
  });

  it("ne référence aucun nom d'icône inconnu dans les maquettes", () => {
    const available = new Set<string>(appIconNames);
    for (const file of mockupFiles) {
      const source = readFileSync(path.join(mockupDir, file), "utf8");
      const used = [...source.matchAll(/<AppIcon name="([^"]+)"/g)].map((match) => match[1]);
      expect(used.every((name) => name !== undefined && available.has(name))).toBe(true);
    }
  });
});

describe("Guidelines générales et RAAM 1.1", () => {
  it.each(["docs/design-system/DESIGN_SYSTEM.md", "docs/design-system/LOVABLE_KNOWLEDGE.md", "AGENTS.md", "CLAUDE.md", ".cursorrules", ".github/copilot-instructions.md"])(
    "%s référence les règles RAAM 1.1",
    (file) => expect(read(file)).toContain("RAAM 1.1"),
  );
});
