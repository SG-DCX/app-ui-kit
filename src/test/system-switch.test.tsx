import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { Switch } from '@/components/screens/Gaps';
import { detectSwitchPlatform } from '@/components/screens/switch-platform';

afterEach(cleanup);

describe('Choix de la plateforme des interrupteurs', () => {
  it('utilise Android sur un appareil Android', () => {
    expect(detectSwitchPlatform('Mozilla/5.0 (Linux; Android 15)')).toBe('android');
  });
  it('utilise iOS sur un iPhone', () => {
    expect(detectSwitchPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)')).toBe('ios');
  });
  it('utilise le gabarit iOS sur desktop', () => {
    expect(detectSwitchPlatform('Mozilla/5.0 (Windows NT 10.0)')).toBe('ios');
  });
});

describe('Interaction de l’interrupteur système', () => {
  it('demande l’activation puis la désactivation par clic', () => {
    const onChange = vi.fn();
    const view = render(<Switch label="Pointer mes opérations" checked={false} onChange={onChange} />);
    const control = screen.getByRole('switch', { name: 'Pointer mes opérations' });
    fireEvent.click(control);
    expect(onChange).toHaveBeenLastCalledWith(true);
    view.rerender(<Switch label="Pointer mes opérations" checked={true} onChange={onChange} />);
    fireEvent.click(control);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
  it('ne change pas un interrupteur désactivé', () => {
    const onChange = vi.fn();
    render(<Switch label="Pointer mes opérations" checked={false} onChange={onChange} disabled />);
    fireEvent.click(screen.getByRole('switch', { name: 'Pointer mes opérations' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});