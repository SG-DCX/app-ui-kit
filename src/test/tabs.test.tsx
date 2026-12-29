import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LibappTabs } from "@/components/ui/LibappTabs";

const four = ["A", "B", "C", "D", "E"].map((l) => ({ id: l, label: l }));

describe("LibappTabs", () => {
  it("garde 16 px de marge et partage l'espace à parts égales", () => {
    render(<LibappTabs tabs={four.slice(0, 2)} activeTab="A" onTabChange={() => {}} />);
    expect(screen.getByRole("tablist").className).toContain("px-[var(--tabs-padding-x)]");
    for (const t of screen.getAllByRole("tab")) expect(t.className).toContain("flex-1");
  });
  it("affiche 4 rubriques au maximum", () => {
    render(<LibappTabs tabs={four} activeTab="A" onTabChange={() => {}} />);
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });
  it("utilise la police du kit et n'a plus de version neutral", () => {
    render(<LibappTabs tabs={four.slice(0, 2)} activeTab="A" onTabChange={() => {}} />);
    expect(screen.getAllByRole("tab")[0]!.className).toContain("font-[family-name:var(--font-body)]");
    expect(readFileSync("src/tokens.css", "utf8")).not.toContain("--tabs-neutral-");
  });
  it("trait rouge en noir, blanc en blanc", () => {
    const { rerender } = render(<LibappTabs tabs={four.slice(0, 2)} activeTab="A" onTabChange={() => {}} />);
    expect(screen.getByTestId("tabs-indicator").className).toContain("--tabs-black-indicator-active");
    rerender(<LibappTabs color="white" tabs={four.slice(0, 2)} activeTab="A" onTabChange={() => {}} />);
    expect(screen.getByTestId("tabs-indicator").className).toContain("--tabs-white-indicator-active");
  });
});
