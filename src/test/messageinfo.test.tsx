import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
describe("MessageInfo : version Info unique", () => {
  it("affiche le texte dans une note", () => {
    render(<LibappMessageInfo message="Votre RIB a bien été enregistré." />);
    expect(screen.getByRole("note").textContent).toContain("Votre RIB a bien été enregistré.");
  });
  it("n'expose plus status ni showIcon", () => {
    const src = readFileSync("src/components/ui/LibappMessageInfo.tsx", "utf8");
    expect(src).not.toMatch(/status|showIcon/);
    expect(src).toContain("border-[var(--messageinfo-border)]");
  });
  it("tokens : radius 12 px", () => {
    expect(readFileSync("src/tokens.css", "utf8")).toMatch(/--messageinfo-radius:\s*var\(--primitive-dimension-12\);/);
  });
});

describe("MessageInfo : actions intégrées", () => {
  it("déclenche séparément chacun des trois liens sans fermer l’encart", () => {
    const onDismiss = vi.fn();
    const actions = [vi.fn(), vi.fn(), vi.fn()];
    const labels = ['Retrouver Wero', 'Retrouver Prélèvements', 'Contestation, réclamation, résiliation'];
    render(<LibappMessageInfo title="Rubriques déplacées" message="Découvrez où elles se trouvent désormais" onDismiss={onDismiss} links={labels.map((label, index) => ({ label, onClick: () => actions[index]?.() }))} />);
    const note = within(screen.getByRole('note'));
    labels.forEach((label, index) => {
      fireEvent.click(note.getByRole('button', { name: label }));
      actions.forEach((action, actionIndex) => expect(action).toHaveBeenCalledTimes(actionIndex <= index ? 1 : 0));
    });
    expect(onDismiss).not.toHaveBeenCalled();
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
