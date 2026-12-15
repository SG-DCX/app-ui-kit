import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LibappSecretcode } from "@/components/ui/LibappSecretcode";
import { SecretcodeDemo } from "@/components/screens/SecretcodeDemo";

describe("LibappSecretcode", () => {
  it("continues the connection preview only after the correct six-digit demo code", () => {
    const onSuccess = vi.fn();
    render(<SecretcodeDemo onSuccess={onSuccess} />);
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(onSuccess).not.toHaveBeenCalled();
    for (const digit of "123456") fireEvent.click(screen.getByRole("button", { name: `Chiffre ${digit}` }));
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("le bouton d'effacement n'est jamais désactivé", () => {
    render(<LibappSecretcode filledCount={0} onDelete={() => {}} />);
    expect(screen.getByRole("button", { name: "Effacer le dernier chiffre" })).not.toBeDisabled();
  });

  it("efface un seul chiffre par appui", () => {
    render(<SecretcodeDemo />);
    for (const k of ["1", "2", "3"]) fireEvent.click(screen.getByRole("button", { name: `Chiffre ${k}` }));
    fireEvent.click(screen.getByRole("button", { name: "Effacer le dernier chiffre" }));
    expect(screen.getByRole("status", { name: "2 chiffres saisis sur 6" })).toBeInTheDocument();
  });

  it("Valider sur une saisie incomplète affiche l'erreur annoncée", () => {
    render(<SecretcodeDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Chiffre 1" }));
    const valider = screen.getByRole("button", { name: "Valider" });
    expect(valider).not.toBeDisabled();
    fireEvent.click(valider);
    expect(screen.getByRole("alert")).toHaveTextContent("Saisissez les 6 chiffres");
  });

  it("un code incorrect affiche le message de l'écran et colore les ronds en rouge", () => {
    const { container } = render(<SecretcodeDemo wrongMessage="Code incorrect, 2 tentatives" />);
    for (let i = 0; i < 6; i++) fireEvent.click(screen.getByRole("button", { name: "Chiffre 9" }));
    fireEvent.click(screen.getByRole("button", { name: "Valider" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Code incorrect, 2 tentatives");
    const dot = container.querySelector(".libapp-secretcode-dot") as HTMLElement;
    expect(dot.dataset["filled"]).toBe("true");
    expect(container.querySelector("[data-state=\"error\"]")).not.toBeNull();
  });
});
