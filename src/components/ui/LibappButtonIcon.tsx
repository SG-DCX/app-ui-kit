import React from 'react';

export type ButtonIconStyle = 'Primary' | 'Secondary' | 'Tertiary';

export interface LibappButtonIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variantStyle?: ButtonIconStyle;
  showFocus?: boolean;
  /**
   * Variante « avec texte » : un libellé visible s'affiche sous la pastille,
   * comme sur les quickaccess. Le nom accessible vient alors de ce texte.
   * Sans `label`, le bouton reste un cercle nu et `aria-label` est obligatoire.
   */
  label?: string;
  'aria-label'?: string;
}

export const LibappButtonIcon: React.FC<LibappButtonIconProps> = ({
  icon,
  variantStyle = 'Primary',
  showFocus = false,
  label,
  disabled: _disabled,
  className = '',
  ...props
}) => {
  // RAAM / DCX : jamais de bouton désactivé, la prop `disabled` est ignorée.
  const disabled = false;
  const styleClasses = (() => {
    if (disabled) {
      return 'bg-[var(--buttonicon-bg-disabled)] text-[var(--buttonicon-primary-icon)] border-0 cursor-not-allowed';
    }
    switch (variantStyle) {
      case 'Primary':
        return 'bg-[var(--buttonicon-primary-bg)] text-[var(--buttonicon-primary-icon)] border-0 hover:opacity-90 cursor-pointer';
      case 'Secondary':
        return 'bg-[var(--buttonicon-secondary-bg)] text-[var(--buttonicon-secondary-icon)] border border-[var(--buttonicon-secondary-border)] hover:bg-[var(--color-bg-default)] cursor-pointer';
      case 'Tertiary':
        return 'bg-transparent text-[var(--buttonicon-tertiary-icon)] border-0 hover:bg-[var(--color-bg-default)] cursor-pointer';
    }
  })();

  const focusClasses = `focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${
    showFocus ? 'ring-2 ring-[var(--color-border-brand-default)] ring-offset-2' : ''
  }`;

  const glyph = <span className="w-[16px] h-[16px] flex items-center justify-center">{icon}</span>;

  if (label) {
    // Variante « avec texte » : la pastille 32 × 32 est inchangée, le libellé
    // s'affiche dessous comme sur les quickaccess ; le nom accessible vient du texte visible.
    return (
      <button
        type="button"
        className={`inline-flex flex-col items-center gap-[var(--buttonicon-label-gap)] border-0 bg-transparent p-0 ${focusClasses} ${className}`}
        {...props}
      >
        <span
          aria-hidden
          className={`inline-flex h-[32px] w-[32px] items-center justify-center rounded-[9999px] p-[8px] transition-all ${styleClasses}`}
        >
          {glyph}
        </span>
        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-center font-semibold leading-tight text-[var(--buttonicon-label-font-size)] text-[var(--buttonicon-label-text)]"
        >
          {label}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center w-[32px] h-[32px] p-[8px] rounded-[9999px] transition-all ${focusClasses} ${styleClasses} ${className}`}
      {...props}
    >
      {glyph}
    </button>
  );
};
