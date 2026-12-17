import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { APP_ICON_SPEC, APP_ICON_SIZES } from "@/components/icons/AppIcon";

const dir = "src/components/icons/svg";

function bounds(svg: string) {
  const nums = [...svg.matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
  const xs = nums.map((n) => n[0]);
  const ys = nums.map((n) => n[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

describe("pictogrammes : 5 tailles officielles", () => {
  it("expose uniquement 16, 24, 32, 48 et 64 px avec marges et traits DCX", () => {
    expect([...APP_ICON_SIZES]).toEqual([16, 24, 32, 48, 64]);
    expect(APP_ICON_SPEC).toEqual({
      16: { padding: 1, stroke: 1.2 }, 24: { padding: 1.5, stroke: 1.5 }, 32: { padding: 2, stroke: 1.8 },
      48: { padding: 3, stroke: 2.1 }, 64: { padding: 4, stroke: 2.4 },
    });
  });

  for (const size of APP_ICON_SIZES) {
    it(`${size} px : chaque pictogramme reste dans sa marge et remplit la zone sur un axe`, () => {
      const pad = APP_ICON_SPEC[size].padding;
      const files = readdirSync(`${dir}/${size}`).filter((f) => f.endsWith(".svg"));
      expect(files).toHaveLength(73);
      for (const f of files) {
        const svg = readFileSync(`${dir}/${size}/${f}`, "utf8");
        if (!svg.includes('fill-rule="evenodd" d=')) continue; // logos de marque : recadrés par transformation
        const b = bounds(svg);
        const t = 0.1;
        expect(b.x0, f).toBeGreaterThanOrEqual(pad - t);
        expect(b.y0, f).toBeGreaterThanOrEqual(pad - t);
        expect(b.x1, f).toBeLessThanOrEqual(size - pad + t);
        expect(b.y1, f).toBeLessThanOrEqual(size - pad + t);
        expect(Math.max(b.x1 - b.x0, b.y1 - b.y0), f).toBeGreaterThan(size - 2 * pad - t);
      }
    });
  }
});
