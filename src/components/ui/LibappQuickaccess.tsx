import React from 'react';

export type QuickaccessStyle = 'Secondary' | 'Tertiary';

export interface LibappQuickaccessProps {
  label: string;
  /** Pictogramme officiel AppIcon en 32 × 32. */
  icon: React.ReactNode;
  variantStyle?: QuickaccessStyle;
  onClick?: () => void;
  className?: string;
}

/** Accès rapide : rond 56 × 56, picto 32 px, libellé SemiBold 16 px jamais tronqué, 8 px sous le rond. */
export const LibappQuickaccess: React.FC<LibappQuickaccessProps> = ({
  label,
  icon,
  variantStyle = 'Secondary',
  onClick,
  className = '',
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`mx-auto flex min-w-[var(--quickaccess-size)] flex-col items-center justify-start gap-[var(--quickaccess-label-gap)] bg-transparent border-0 p-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded-lg ${className}`}
  >
    <span
      className={`flex h-[var(--quickaccess-size)] w-[var(--quickaccess-size)] shrink-0 items-center justify-center rounded-full shadow-[var(--quickaccess-shadow)] transition-transform group-hover:scale-105 text-[var(--quickaccess-icon-default)] ${
        variantStyle === 'Tertiary' ? 'bg-[var(--color-bg-brand-light)]' : 'bg-[var(--quickaccess-bg-default)]'
      }`}
    >
      <span aria-hidden="true" className="flex h-[var(--quickaccess-icon-size)] w-[var(--quickaccess-icon-size)] items-center justify-center">
        {icon}
      </span>
    </span>
    <span
      style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
      className="whitespace-nowrap text-center font-semibold leading-[var(--quickaccess-label-line-height)] text-[length:var(--quickaccess-label-font-size)] text-[var(--quickaccess-text-default)]"
    >
      {label}
    </span>
  </button>
);
