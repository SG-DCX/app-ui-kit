import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
describe("MessageInfo : version Info unique", () => {
  it("affiche le texte dans une note", () => {
    render(<LibappMessageInfo message="Votre RIB a bien été enregistré." />);
    expect(screen.getByRole("note").textContent).toContain("Votre RIB a bien été enregistré.");
  });
  it("n'expose plus status, title ni showIcon", () => {
    const src = readFileSync("src/components/ui/LibappMessageInfo.tsx", "utf8");
    expect(src).not.toMatch(/status|title|showIcon/);
    expect(src).toContain("border-[var(--messageinfo-border)]");
  });
  it("tokens : radius 12 px", () => {
    expect(readFileSync("src/tokens.css", "utf8")).toMatch(/--messageinfo-radius:\s*12px;/);
  });
});

describe("MessageInfo : fermeture facultative", () => {
  it("sans onDismiss, aucune croix", () => {
    render(<LibappMessageInfo message="Info" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("avec onDismiss, la croix appelle la fermeture", async () => {
    const { fireEvent } = await import("@testing-library/react");
    let closed = false;
    render(<LibappMessageInfo message="Info" onDismiss={() => { closed = true; }} />);
    fireEvent.click(screen.getByRole("button", { name: "Fermer l'information" }));
    expect(closed).toBe(true);
  });
});
