import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const css = readFileSync("src/tokens.css", "utf8");
const w3c = JSON.parse(readFileSync("src/tokens.w3c.json", "utf8"));
const component = readFileSync("src/components/ui/LibappHeader.tsx", "utf8");

describe("header : zones de pictogrammes 24/24 espacées de 24 px", () => {
  it("les actions occupent 24 px de large et laissent 24 px entre elles", () => {
    expect(component).toContain("w-[var(--header-icon-size)]");
    expect(component).toContain("gap-[var(--header-icon-gap)]");
    expect(component).toContain("px-[var(--header-icon-edge)]");
    expect(component).not.toContain("w-11");
    expect(component).not.toContain("px-[6px]");
    expect(component).not.toMatch(/gap-1(?![.\d])/);
  });

  it("les tokens header portent les valeurs DCX", () => {
    expect(css).toMatch(/--header-icon-size:\s*var\(--icon-size-24\);/);
    expect(css).toMatch(/--header-icon-gap:\s*var\(--primitive-dimension-24\);/);
    expect(css).toMatch(/--header-icon-edge:\s*var\(--primitive-dimension-16\);/);
    expect(w3c.component.header["icon-size"].$value).toBe("{component.icon.size-24}");
    expect(w3c.component.header["icon-gap"].$value).toBe("{primitive.dimension.24}");
    expect(w3c.component.header["icon-edge"].$value).toBe("{primitive.dimension.16}");
  });
});
