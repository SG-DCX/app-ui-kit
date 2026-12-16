import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { LibappJauge } from '@/components/ui/LibappJauge';
import { LibAppDrawer } from '@/components/ui/LibAppDrawer';
import { LibappButton } from '@/components/ui/LibappButton';

afterEach(cleanup);

describe('Jauge et panneau bas', () => {
  it('expose la progression de 56 % et la phrase calculée', () => {
    render(<LibappJauge value={56} amount="2 345,56 €" />);
    expect(screen.getByRole('meter', { name: 'Seuil du compte' })).toHaveAttribute('aria-valuenow', '56');
    expect(screen.getByText('Soit 56% du seuil max. configuré')).toBeInTheDocument();
  });

  it('masque puis affiche le solde', () => {
    function Example() {
      const [hidden, setHidden] = useState(false);
      return <LibappJauge value={56} amount="2 345,56 €" hidden={hidden} onToggleHidden={() => setHidden(!hidden)} />;
    }
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Masquer le solde' }));
    expect(screen.getByText('Solde masqué')).toBeInTheDocument();
    expect(document.querySelector('[data-part="mask-stars"]')?.textContent).toBe('****');
    fireEvent.click(screen.getByRole('button', { name: 'Afficher le solde' }));
    expect(screen.getByText('2 345,56 €')).toBeInTheDocument();
  });

  it('permet de passer du volet replié au panneau puis de le refermer', () => {
    function Example() {
      const [open, setOpen] = useState(false);
      return <LibAppDrawer open={open} onClose={() => setOpen(false)} title="Assistance" collapsedContent={<LibappButton onClick={() => setOpen(true)}>Ouvrir</LibappButton>}><p>Question du client</p></LibAppDrawer>;
    }
    render(<Example />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir' }));
    expect(screen.getByRole('dialog', { name: 'Assistance' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ouvrir' })).toBeInTheDocument();
  });
});
describe("LibappJauge : animations", () => {
  it("l'arc part de 0 puis se remplit jusqu'à la valeur", async () => {
    const { render: r, waitFor } = await import("@testing-library/react");
    const { LibappJauge } = await import("@/components/ui/LibappJauge");
    const { container } = r(<LibappJauge value={56} amount="2 345,56 €" />);
    const fill = () => container.querySelector('[data-part="jauge-fill"]')?.getAttribute("stroke-dasharray");
    await waitFor(() => expect(fill()).toBe("56 100"));
  });
  it("garde montant et étoiles superposés pour le fondu de l'œil", async () => {
    const { render: r } = await import("@testing-library/react");
    const { LibappJauge } = await import("@/components/ui/LibappJauge");
    const { container } = r(<LibappJauge value={56} amount="2 345,56 €" hidden />);
    expect(container.querySelector('[data-part="amount"]')?.className).toContain("opacity-0");
    expect(container.querySelector('[data-part="mask"]')?.className).toContain("opacity-100");
  });
});
