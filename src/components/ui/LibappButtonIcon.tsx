import React from 'react';

export type ButtonIconStyle = 'Primary' | 'Secondary' | 'Tertiary';

export interface LibappButtonIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variantStyle?: ButtonIconStyle;
  showFocus?: boolean;
  'aria-label': string;
}

export const LibappButtonIcon: React.FC<LibappButtonIconProps> = ({
  icon,
  variantStyle = 'Primary',
  showFocus = false,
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

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center w-[32px] h-[32px] p-[8px] rounded-[9999px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${
        showFocus ? 'ring-2 ring-[var(--color-border-brand-default)] ring-offset-2' : ''
      } ${styleClasses} ${className}`}
      {...props}
    >
      <span className="w-[16px] h-[16px] flex items-center justify-center">{icon}</span>
    </button>
  );
};
