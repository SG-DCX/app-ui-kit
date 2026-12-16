import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LibappWidget } from '@/components/ui/LibappWidget';

const account = { label: 'Compte Commun', number: 'N° ****5643', amount: '1 895,98 €' };

describe('Variantes de carte du Widget', () => {
  it('conserve le montant pour une carte à débit différé', () => {
    render(
      <LibappWidget
        type="Compte"
        title="Comptes courants"
        account={account}
        cards={[{ label: 'Visa Premier', number: '•••• 1234', amount: '-120,00 €', tag: 'Débit différé' }]}
      />,
    );

    expect(screen.getByText('Débit différé')).toBeInTheDocument();
    expect(screen.getByText('-120,00 €')).toBeInTheDocument();
  });

  it('remplace le montant par une carte à débit immédiat navigable', () => {
    const onClick = vi.fn();
    render(
      <LibappWidget
        type="Compte"
        title="Comptes courants"
        account={account}
        cards={[{ label: 'CB Visa', number: 'N° ****9843', variant: 'immediate', onClick }]}
      />,
    );

    expect(screen.getByText('Débit immédiat')).toBeInTheDocument();
    expect(screen.queryByText('-120,00 €')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /CB Visa/ }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
