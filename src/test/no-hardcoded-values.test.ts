import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";

const dir = "src/components/ui";
const files = readdirSync(dir).filter((f) => /^(Libapp.*|LibAppDrawer|Tag|Tooltips|TooltipsSpotlight)\.tsx$/.test(f));

/** Les composants du kit utilisent les tokens : ni valeur en px, ni couleur, ni échelle Tailwind. */
describe("Aucune valeur en dur dans les composants", () => {
  it.each(files)("%s", (file) => {
    const source = readFileSync(`${dir}/${file}`, "utf8").replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*/g, "");
    expect(source).not.toMatch(/\b(?:text|leading|rounded|p[xytblr]?|m[xytblr]?|gap|w|h|size|min-h|min-w|max-w|border|top|right|bottom|left)-\[-?[\d.]+px\]/);
    expect(source).not.toMatch(/#[0-9a-fA-F]{6}\b|rgba?\(/);
    expect(source).not.toMatch(/(?<![\w-])(?:shadow-(?:sm|md|lg|xl)|duration-\d+|leading-(?:none|tight|snug|relaxed)|text-(?:xs|sm|base|lg|xl))\b/);
    expect(source).not.toMatch(/(?<![\w-])(?:p[xytblr]?|m[xytblr]?|gap)-[1-9]\d*(?![\w.[-])/);
  });
});

describe("Interligne des textes de 14 px", () => {
  it("vaut toujours 22 px dans les composants du kit", () => {
    const dir = "src/components/ui";
    for (const file of readdirSync(dir).filter((f) => /^(Libapp|LibApp|Tag|Tooltips).*\.tsx$/.test(f))) {
      for (const line of readFileSync(`${dir}/${file}`, "utf8").split("\n")) {
        if (line.includes("text-[length:var(--font-size-14)]")) expect(`${file} ${line}`).toContain("leading-[var(--line-height-22)]");
      }
    }
  });
});
