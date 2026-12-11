import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { AppIcon } from "@/components/icons/AppIcon";

const label = "Confirmer le virement vers le compte de mon bénéficiaire";

describe("boutons à libellé tronqué", () => {
  it.each(["fill", "hug"] as const)("conserve le libellé complet accessible en mode %s", (width) => {
    render(<LibappButton width={width} icon={<svg aria-label="Décor" />}>{label}</LibappButton>);
    expect(screen.getByRole("button", { name: label })).toHaveAccessibleName(label);
  });
  it("conserve le libellé complet des liens et chevrons", () => {
    render(<><LibappButtonLink label={label} /><LibappButtonLink label={label} statusIcon="Right" icon={<AppIcon name="chevron-down" className="-rotate-90" />} /></>);
    expect(screen.getAllByRole("button", { name: label })).toHaveLength(2);
  });
  it("transmet la référence pour permettre la gestion du focus", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<LibappButton ref={ref} width="fill">Continuer</LibappButton>);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Continuer" }));
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });
});
