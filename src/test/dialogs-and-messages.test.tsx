import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { LibappAppTour } from "@/components/ui/LibappAppTour";
import { Tooltips } from "@/components/ui/Tooltips";
import { LibappCarousseldot } from "@/components/ui/LibappCarousseldot";
import { LibappJauge } from "@/components/ui/LibappJauge";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappModal } from "@/components/ui/LibappModal";
import { LibappToaster } from "@/components/ui/LibappToaster";
import { LibappProgressBar } from "@/components/ui/LibappProgressBar";

afterEach(cleanup);

function Example({ collapsed = false }: { collapsed?: boolean }) {
  const [open, setOpen] = useState(false);
  const opener = <button onClick={() => setOpen(true)}>Ouvrir</button>;
  return (
    <>
      {!collapsed && opener}
      <LibAppDrawer open={open} onClose={() => setOpen(false)} title="Choisir un compte" collapsedContent={collapsed ? opener : undefined}>
        <button>Compte courant</button>
      </LibAppDrawer>
    </>
  );
}
const openIt = () => {
  const button = screen.getByRole("button", { name: "Ouvrir" });
  button.focus();
  fireEvent.click(button);
  return screen.getByRole("dialog", { name: "Choisir un compte" });
};
const swipe = (panel: HTMLElement, distance: number, duration: number) => {
  Object.defineProperty(panel, "offsetHeight", { value: 200, configurable: true });
  const zone = panel.querySelector("[data-drawer-swipe]")!;
  const fire = (type: string, clientY: number, time: number) => {
    const event = new MouseEvent(type, { bubbles: true, clientY });
    Object.defineProperty(event, "timeStamp", { value: time });
    fireEvent(zone, event);
  };
  fire("pointerdown", 100, 1000);
  fire("pointermove", 100 + distance, 1000 + duration);
  fire("pointerup", 100 + distance, 1000 + duration);
};

describe("Drawer : focus", () => {
  it("entre dans le panneau, y reste et revient au bouton d'origine", () => {
    render(<Example />);
    const panel = openIt();
    expect(document.activeElement).toBe(panel);
    const close = screen.getByRole("button", { name: "Fermer" });
    const last = screen.getByRole("button", { name: "Compte courant" });
    last.focus();
    fireEvent.keyDown(last, { key: "Tab" });
    expect(document.activeElement).toBe(close);
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(last);
    fireEvent.keyDown(last, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ouvrir" }));
  });
  it("revient sur l'aperçu replié, même s'il a été recréé", () => {
    render(<Example collapsed />);
    openIt();
    fireEvent.click(screen.getByRole("button", { name: "Fermer" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ouvrir" }));
  });
});

describe("Drawer : titre", () => {
  it("reste lu par le lecteur d'écran quand il est masqué", () => {
    render(<LibAppDrawer open onClose={() => {}} title="Trier les opérations" showTitle={false}>Texte</LibAppDrawer>);
    expect(screen.getByRole("dialog", { name: "Trier les opérations" })).toBeInTheDocument();
    expect(screen.getByText("Trier les opérations").className).toBe("sr-only");
  });
});

describe("Drawer : geste de fermeture", () => {
  it("ferme après un quart de la hauteur ou un geste rapide", () => {
    render(<Example />);
    swipe(openIt(), 80, 1000);
    expect(screen.queryByRole("dialog")).toBeNull();
    swipe(openIt(), 30, 30);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("revient en place après un geste court et lent, ou vers le haut", () => {
    render(<Example />);
    const panel = openIt();
    swipe(panel, 20, 1000);
    swipe(panel, -150, 100);
    expect(panel).toBeInTheDocument();
    expect(panel.style.transform).toBe("");
  });
});

describe("ProgressBar : texte agrandi", () => {
  it("laisse le libellé passer à la ligne sans élargir la barre", () => {
    render(<LibappProgressBar value={40} label="Chargement de vos documents de souscription en cours" />);
    const bar = screen.getByRole("progressbar");
    expect(bar.className).toContain("max-w-[var(--progressbar-width)]");
    expect(screen.getByText(/Chargement de vos/).className).not.toContain("truncate");
  });
});

describe("Modal", () => {
  function ModalExample() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Ouvrir</button>
        <LibappModal open={open} onClose={close} title="Confirmer ?" primaryAction={{ label: "Confirmer", onClick: close }} />
      </>
    );
  }
  it("garde le focus, puis le rend au bouton d'origine", () => {
    render(<ModalExample />);
    const opener = screen.getByRole("button", { name: "Ouvrir" });
    opener.focus();
    fireEvent.click(opener);
    expect(document.activeElement).toBe(screen.getByRole("dialog", { name: "Confirmer ?" }));
    const last = screen.getByRole("button", { name: "Confirmer" });
    last.focus();
    fireEvent.keyDown(last, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fermer" }));
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(document.activeElement).toBe(opener);
  });
  it("écarte le titre de la croix, seulement quand ils sont à la même hauteur", () => {
    const title = () => screen.getByRole("heading").className;
    const { rerender } = render(<LibappModal open onClose={() => {}} title="Titre" />);
    expect(title()).toContain("px-[var(--modal-title-inset)]");
    rerender(<LibappModal open onClose={() => {}} title="Titre" align="left" />);
    expect(title()).toContain("pr-[var(--modal-title-inset)]");
    rerender(<LibappModal open onClose={() => {}} title="Titre" illustration={<i />} />);
    expect(title()).not.toContain("--modal-title-inset");
    rerender(<LibappModal open onClose={() => {}} title="Titre" showCloseButton={false} />);
    expect(title()).not.toContain("--modal-title-inset");
  });
});

describe("MessageInfo : liens", () => {
  it("offrent une zone tactile d'au moins 24 px", () => {
    render(<LibappMessageInfo message="Info" links={[{ label: "Retrouver Wero", onClick: () => {} }]} />);
    expect(screen.getByRole("button", { name: "Retrouver Wero" }).className).toContain("min-h-[var(--messageinfo-link-min-height)]!");
  });
});

describe("Toaster : contraste", () => {
  it("écrit en noir sur l'orange, en blanc sur les autres fonds", () => {
    const { rerender } = render(<LibappToaster open message="Info" status="warning" duration={0} onClose={() => {}} />);
    expect(screen.getByRole("status").className).toContain("text-[var(--toaster-text-on-warning)]");
    expect(screen.getByRole("status").className).not.toContain("--toaster-text-inverse");
    rerender(<LibappToaster open message="Info" status="info" duration={0} onClose={() => {}} />);
    expect(screen.getByRole("status").className).toContain("text-[var(--toaster-text-inverse)]");
  });
});

describe("AppTour", () => {
  it("prend le focus, ferme avec Échap et utilise les barres système du kit", () => {
    let closed = false;
    const { container } = render(<LibappAppTour open title="Bienvenue" description="Texte" primaryLabel="Commencer" onPrimaryClick={() => {}} onClose={() => { closed = true; }} />);
    expect(document.activeElement).toBe(screen.getByRole("dialog", { name: "Bienvenue" }));
    expect(container.querySelector('[data-system="statusbar"]')).not.toBeNull();
    expect(container.querySelector('[data-system="home-indicator"]')).not.toBeNull();
    screen.getByRole("button", { name: "Commencer" }).focus();
    fireEvent.keyDown(document.activeElement!, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fermer la visite guidée" }));
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(closed).toBe(true);
  });
});

describe("Tooltips : bouton", () => {
  it("dit « Terminer » à la dernière étape, sauf libellé choisi", () => {
    const { rerender } = render(<Tooltips title="Étape" step={1} totalSteps={2} />);
    expect(screen.getByRole("button", { name: "Suivant" })).toBeInTheDocument();
    rerender(<Tooltips title="Étape" step={2} totalSteps={2} />);
    expect(screen.getByRole("button", { name: "Terminer" })).toBeInTheDocument();
    rerender(<Tooltips title="Étape" step={2} totalSteps={2} ctaLabel="J'ai compris" />);
    expect(screen.getByRole("button", { name: "J'ai compris" })).toBeInTheDocument();
    rerender(<Tooltips title="Étape" />);
    expect(screen.getByRole("button", { name: "Suivant" })).toBeInTheDocument();
  });
});

describe("Carousseldot et Jauge : limites", () => {
  it("affiche jusqu'à 10 points, et prévient au-delà", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { rerender } = render(<LibappCarousseldot totalItems={10} activeIndex={9} onSelect={() => {}} />);
    expect(screen.getAllByRole("button")).toHaveLength(10);
    expect(warn).not.toHaveBeenCalled();
    rerender(<LibappCarousseldot totalItems={11} activeIndex={0} onSelect={() => {}} />);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });
  it("arrête la jauge à 100 %", () => {
    render(<LibappJauge value={130} amount="2 345,56 €" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
  });
});
