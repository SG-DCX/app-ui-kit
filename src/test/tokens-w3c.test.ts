import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Une seule vérité : tokens.css et tokens.w3c.json (DTCG 2025.10) portent les mêmes tokens et les mêmes valeurs. */
type Token = { $type: string; $value: unknown; $extensions?: Record<string, { css?: string; cssUnit?: string }> };
const EXT = "com.github.sg-dcx.libapp";
const css = readFileSync("src/tokens.css", "utf8");
const root = css.slice(0, css.indexOf("\n}\n"));
const vars = new Map([...root.matchAll(/^\s+(--[\w-]+):\s*([^;]+);/gm)].map((m) => [m[1]!, m[2]!.trim()]));
const tokens = new Map<string, Token>();
const walk = (node: Record<string, unknown>, path: string[]) => {
  if ("$value" in node) { tokens.set(path.join("."), node as unknown as Token); return; }
  for (const [key, child] of Object.entries(node)) if (!key.startsWith("$")) walk(child as Record<string, unknown>, [...path, key]);
};
walk(JSON.parse(readFileSync("src/tokens.w3c.json", "utf8")), []);

const resolve = (value: unknown): unknown => typeof value === "string" && value.startsWith("{") ? resolve(tokens.get(value.slice(1, -1))?.$value) : value;
const resolveCss = (value: string): string => value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => resolveCss(vars.get(name) ?? `absent:${name}`));
const px = (v: unknown) => { const d = v as { value: number; unit: string }; return `${d.value}${d.unit}`; };
const rgba = (v: unknown) => { const c = v as { components: number[]; alpha: number }; return [...c.components.map((x) => Math.round(x * 255)), c.alpha].join(","); };
const cssColor = (v: string) => v === "transparent" ? "0,0,0,0" : v.startsWith("#") ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)).concat(1).join(",") : v.match(/[\d.]+/g)!.map(Number).join(",");
const byCss = new Map([...tokens].flatMap(([path, t]) => { const name = t.$extensions?.[EXT]?.css; return name ? [[name, { path, t }] as const] : []; }));

describe("Tokens CSS et W3C", () => {
  it("contiennent les mêmes tokens", () => {
    expect([...byCss.keys()].sort()).toEqual([...vars.keys()].sort());
  });
  it("ont des alias valides", () => {
    for (const [path, t] of tokens) expect(resolve(t.$value), path).toBeDefined();
  });
  it("portent les mêmes valeurs", () => {
    for (const [name, { path, t }] of byCss) {
      const v = resolve(t.$value), c = resolveCss(vars.get(name)!);
      if (c.startsWith("calc(")) continue;
      if (t.$type === "color") expect(cssColor(c), path).toBe(rgba(v));
      else if (t.$type === "dimension" || t.$type === "duration") expect(c, path).toBe(px(v));
      else if (t.$type === "cubicBezier") expect(c.match(/[\d.]+/g)!.map(Number), path).toEqual(v);
      else if (t.$type === "number" || t.$type === "fontWeight") expect(parseFloat(c), path).toBe(v);
    }
  });
  it("n'ont pas de mesure ni de couleur en dur hors des primitives", () => {
    const raw = [...tokens].filter(([p, t]) => !p.startsWith("primitive.") && ["color", "dimension", "duration", "fontWeight"].includes(t.$type) && typeof t.$value !== "string");
    expect(raw.map(([p]) => p)).toEqual([]);
  });
  it("appliquent les tailles de texte avec length:, sinon Tailwind les lit comme une couleur", () => {
    const wrong = readdirSync("src/components/ui").filter((f) => /text-\[var\(--[\w-]*font-size\)\]/.test(readFileSync(`src/components/ui/${f}`, "utf8")));
    expect(wrong).toEqual([]);
  });
  it("relient les paddings, gaps et arrondis des composants au niveau sémantique quand la valeur existe", () => {
    const scale = (group: string) => new Set([...tokens].filter(([p]) => p.startsWith(`semantic.${group}.`)).map(([, t]) => t.$value));
    const spacing = scale("spacing"), radius = scale("radius");
    const direct = [...tokens].filter(([p, t]) => p.startsWith("component.") && !p.startsWith("component.icon.")
      && ((/radius$/.test(p) && radius.has(t.$value)) || (/(gap|padding|padding-x|padding-y)$/.test(p) && spacing.has(t.$value))));
    expect(spacing.size).toBeGreaterThan(0);
    expect(direct.map(([p]) => p)).toEqual([]);
  });
  it("n'ont plus de padding, gap, arrondi ou taille de pictogramme hors échelle", () => {
    // Exceptions : positions calculées, et non des espacements.
    const exceptions = ["component.header.overlap-padding-bottom", "component.toaster.offset-bottom"];
    const raw = [...tokens].filter(([p, t]) => p.startsWith("component.") && !p.startsWith("component.icon.") && !exceptions.includes(p)
      && /(gap|padding|padding-[a-z-]+|radius|close-offset|icon-size)$/.test(p) && String(t.$value).startsWith("{primitive."));
    expect(raw.map(([p]) => p)).toEqual([]);
  });
  it("passent par la sémantique pour les textes, durées, voiles et hauteurs déjà prévus", () => {
    const system = /^component\.(icon|statusbar|home-indicator|switch)\./;
    const raw = [...tokens].filter(([p, t]) => p.startsWith("component.") && !system.test(p) && String(t.$value).startsWith("{primitive.")
      && (/(font-size|line-height|weight|duration|easing|overlay-bg|offset)$/.test(p) || t.$type === "fontWeight" || t.$type === "duration"));
    expect(raw.map(([p]) => p)).toEqual([]);
  });
});
