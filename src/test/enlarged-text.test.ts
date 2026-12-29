import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const read = (name: string) => readFileSync(`src/components/ui/${name}.tsx`, "utf8");

/** Un texte agrandi par le client doit faire grandir l'élément, jamais déborder ni être coupé. */
describe("Texte agrandi : hauteurs minimales", () => {
  const rows: [string, string[]][] = [
    ["LibappTile", ["--tile-simple-height"]],
    ["LibappTabbar", ["--tabbar-row-height"]],
    ["LibappHeader", ["--header-row-height"]],
    ["LibappTabs", ["--tabs-height"]],
    ["LibappInput", ["--input-height", "--input-height-transfer"]],
    ["LibappSearchbar", ["--searchbar-height"]],
    ["LibappOptionCard", ["--optioncard-height"]],
    ["LibappButtonAction", ["--buttonaction-height"]],
    ["LibappProgressBar", ["--progressbar-height"]],
    ["LibappReviveHome", ["--revivehome-height"]],
    ["LibappRevive", ["--revive-height"]],
  ];
  for (const [file, tokens] of rows) {
    it(`${file} grandit avec son texte`, () => {
      const source = read(file);
      for (const token of tokens) {
        expect(source).toContain(`min-h-[var(${token})]`);
        expect(source).not.toMatch(new RegExp(`(?<!min-)h-\\[var\\(${token}\\)\\]`));
      }
    });
  }
  it("ne coupe pas les titres du header, d'OptionCard et des actions de carte", () => {
    for (const file of ["LibappHeader", "LibappOptionCard", "LibappCBDetail"]) expect(read(file)).not.toMatch(/\btruncate\b/);
  });
});
