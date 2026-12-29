import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";

afterEach(cleanup);

describe("Focus de la Checkbox", () => {
  it("reprend l'anneau des boutons : 2 px, à 2 px de la case", () => {
    const { container } = render(<LibappCheckbox label="J'accepte" checked={false} onChange={() => {}} />);
    const box = container.querySelector("input + span")!;
    expect(box.className).toContain("peer-focus-visible:outline-[length:var(--focus-ring-width)]");
    expect(box.className).toContain("peer-focus-visible:outline-offset-[var(--checkbox-focus-offset)]");
    expect(readFileSync("src/tokens.css", "utf8")).toContain("--checkbox-focus-offset: var(--offset-focus);");
  });
});
