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
        return 'bg-[var(--buttonicon-secondary-bg)] text-[var(--buttonicon-secondary-icon)] border-[length:var(--buttonicon-border-width)] border-[var(--buttonicon-secondary-border)] hover:bg-[var(--color-bg-default)] cursor-pointer';
      case 'Tertiary':
        return 'bg-transparent text-[var(--buttonicon-tertiary-icon)] border-0 hover:bg-[var(--color-bg-default)] cursor-pointer';
    }
  })();

  const focusClasses = `focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${
    showFocus ? 'ring-2 ring-[var(--color-border-brand-default)] ring-offset-2' : ''
  }`;

  // Avec libellé : anneau arrondi autour de la pastille et du texte, à 4 px, au lieu d'un rectangle.
  const labelFocusClasses = `rounded-[var(--radius-12)] focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--offset-focus-text)] focus-visible:outline-[var(--color-border-brand-default)] ${
    showFocus ? 'outline-[length:var(--focus-ring-width)] outline-offset-[var(--offset-focus-text)] outline-[var(--color-border-brand-default)]' : ''
  }`;

  const glyph = <span className="size-[var(--size-icon-16)] shrink-0 flex items-center justify-center">{icon}</span>;

  if (label) {
    // Variante « avec texte » : pastille 56 × 56 à ombre portée sans contour, picto 32 × 32, le libellé
    // s'affiche dessous comme sur les quickaccess ; le nom accessible vient du texte visible.
    return (
      <button
        type="button"
        className={`inline-flex flex-col items-center gap-[var(--buttonicon-label-gap)] border-0 bg-transparent p-0 ${labelFocusClasses} ${className}`}
        {...props}
      >
        <span
          aria-hidden
          className={`inline-flex h-[var(--buttonicon-label-size)] w-[var(--buttonicon-label-size)] items-center justify-center rounded-[var(--buttonicon-radius)] border-0 shadow-[var(--buttonicon-label-shadow)] transition-all ${
            variantStyle === 'Primary'
              ? 'bg-[var(--buttonicon-primary-bg)] text-[var(--buttonicon-primary-icon)]'
              : 'bg-[var(--buttonicon-label-bg)] text-[var(--buttonicon-secondary-icon)]'
          }`}
        >
          <span className="flex h-[var(--buttonicon-label-icon-size)] w-[var(--buttonicon-label-icon-size)] items-center justify-center [&>svg]:h-full [&>svg]:w-full">
            {icon}
          </span>
        </span>
        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="whitespace-nowrap text-center font-semibold text-[length:var(--buttonicon-label-font-size)] leading-[var(--buttonicon-label-line-height)] text-[var(--buttonicon-label-text)]"
        >
          {label}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center size-[var(--buttonicon-size)] p-[var(--buttonicon-padding)] rounded-[var(--buttonicon-radius)] transition-all ${focusClasses} ${styleClasses} ${className}`}
      {...props}
    >
      {glyph}
    </button>
  );
};
