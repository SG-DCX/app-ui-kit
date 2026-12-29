import React from 'react';

export interface LibappButtonActionProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Libellé court ; il passe à la ligne plutôt que d'être coupé. */
  label: string;
  /** Pictogramme officiel AppIcon en 16 × 16. */
  icon: React.ReactNode;
}

/** Action liée à un objet affiché (carte, contrat) : bouton compact blanc avec pictogramme, posé par deux et de largeur égale. */
export const LibappButtonAction = React.forwardRef<HTMLButtonElement, LibappButtonActionProps>(
  ({ label, icon, className = '', ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={`libapp-focus flex min-h-[var(--buttonaction-height)] min-w-0 flex-1 cursor-pointer items-center justify-center gap-[var(--buttonaction-gap)] rounded-[var(--buttonaction-radius)] border-[length:var(--buttonaction-border-width)] border-[var(--buttonaction-border)] bg-[var(--buttonaction-bg)] px-[var(--buttonaction-padding-x)] font-[family-name:var(--font-body)] text-[length:var(--buttonaction-font-size)] leading-[var(--buttonaction-line-height)] font-semibold text-[var(--buttonaction-text)] shadow-[var(--buttonaction-shadow)] hover:bg-[var(--color-bg-default)] ${className}`}
      {...props}
    >
      <span aria-hidden="true" className="flex size-[var(--buttonaction-icon-size)] shrink-0 items-center justify-center">{icon}</span>
      <span className="min-w-0 text-center">{label}</span>
    </button>
  ),
);
LibappButtonAction.displayName = 'LibappButtonAction';
