import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappButton } from "@/components/ui/LibappButton";

describe("espacement des flèches", () => {
  it("lien avec flèche : 4 px et icône 16 px", () => {
    const { getByRole } = render(<LibappButtonLink label="Infos" statusIcon="Right" iconType="arrow" icon={<span />} />);
    const b = getByRole("button");
    expect(b.className).toContain("gap-[var(--button-arrow-gap)]");
    expect(b.querySelector('[data-icon-type="arrow"]')!.className).toContain("w-[var(--button-arrow-size)]");
  });
  it("pictogramme : 8 px", () => {
    const { getByRole } = render(<LibappButtonLink label="Infos" statusIcon="Right" icon={<span />} />);
    expect(getByRole("button").className).toContain("gap-[var(--button-icon-gap)]");
  });
  it("bouton tertiaire avec flèche : 4 px", () => {
    const { getByRole } = render(<LibappButton variant="tertiary" iconType="arrow" icon={<span />}>Suite</LibappButton>);
    expect(getByRole("button").className).toContain("gap-[var(--button-arrow-gap)]");
  });
});
