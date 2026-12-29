import React from 'react';

export interface LibappHomeIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `dark` : barre foncée (fond clair) ; `light` : barre blanche (fond sombre). */
  tone?: 'dark' | 'light';
}

/** Indicateur d'accueil iOS illustratif : zone de 34 px, barre 134 × 5 px à 8 px du bas. */
export const LibappHomeIndicator = React.forwardRef<HTMLDivElement, LibappHomeIndicatorProps>(
  ({ tone = 'dark', className = '', ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      data-system="home-indicator"
      className={`flex h-[var(--home-indicator-height)] items-end justify-center pb-[var(--home-indicator-bottom)] ${className}`}
    >
      <span
        className={`block h-[var(--home-indicator-bar-height)] w-[var(--home-indicator-bar-width)] rounded-[var(--radius-pill)] ${
          tone === 'dark' ? 'bg-[var(--home-indicator-bar-dark)]' : 'bg-[var(--home-indicator-bar-light)]'
        }`}
      />
    </div>
  ),
);
LibappHomeIndicator.displayName = 'LibappHomeIndicator';
