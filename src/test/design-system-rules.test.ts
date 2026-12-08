import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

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
  it("contient les 30 composants officiels", () => {
    expect(kitFiles).toHaveLength(30);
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
});
