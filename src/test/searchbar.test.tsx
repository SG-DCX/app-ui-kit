import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LibappSearchbar } from '@/components/ui/LibappSearchbar';

describe('LibappSearchbar', () => {
  it('rend le titre facultatif et conserve un nom accessible sans titre', () => {
    const { container, rerender } = render(
      <LibappSearchbar value="" onChange={() => {}} placeholder="Rechercher une opération" />,
    );

    expect(container.querySelector('label')).not.toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Rechercher une opération' })).toBeInTheDocument();

    rerender(
      <LibappSearchbar label="Recherche d’opérations" value="" onChange={() => {}} />,
    );
    expect(screen.getByLabelText('Recherche d’opérations')).toBeInTheDocument();
  });

  it('n’affiche jamais le titre ni son aide dans le header', () => {
    const { container } = render(
      <LibappSearchbar context="header" label="Recherche" infoText="Par opération." value="" onChange={() => {}} />,
    );

    expect(container.querySelector('label')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Information sur Recherche' })).not.toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Recherche' })).toBeInTheDocument();
  });

  it('efface la saisie et rend le focus au champ', () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(<LibappSearchbar value="virement" onChange={onChange} onClear={onClear} />);

    fireEvent.click(screen.getByRole('button', { name: 'Effacer la recherche' }));

    expect(onChange).toHaveBeenCalledWith('');
    expect(onClear).toHaveBeenCalledOnce();
    expect(screen.getByRole('searchbox')).toHaveFocus();
  });

  it('lance la même recherche au clic et à la validation du formulaire', () => {
    const onSubmit = vi.fn();
    render(<LibappSearchbar value="virement" onChange={() => {}} onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole('button', { name: 'Lancer la recherche' }));
    const form = screen.getByRole('searchbox').closest('form');
    expect(form).not.toBeNull();
    fireEvent.submit(form!);

    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(onSubmit).toHaveBeenNthCalledWith(1, 'virement');
    expect(onSubmit).toHaveBeenNthCalledWith(2, 'virement');
  });
});
