import React from 'react';

export type ButtonVariant = 'primary' | 'primary-alt' | 'secondary' | 'tertiary';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';

export interface LibappButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const LibappButton: React.FC<LibappButtonProps> = ({
  variant = 'primary',
  size = 'lg',
  icon,
  iconPosition = 'left',
  disabled: _disabled,
  children,
  className = '',
  ...props
}) => {
  // RAAM / DCX : jamais de bouton désactivé, la prop `disabled` est ignorée.
  const disabled = false;
  const sizeClasses: Record<ButtonSize, string> = {
    lg: 'w-full max-w-[240px] h-[48px] px-5 text-[16px]',
    md: 'w-full max-w-[240px] h-[40px] px-4 text-[16px]',
    sm: 'min-w-[120px] h-[34px] px-4 text-[14px]',
    xs: 'min-h-[24px] px-2 text-[14px]',
  };

  const variantClasses: Record<ButtonVariant, string> = {
    primary: disabled
      ? 'bg-[var(--button-primary-bg-disabled)] text-[var(--button-primary-text-default)] border-0 cursor-not-allowed'
      : 'bg-[var(--button-primary-bg-default)] text-[var(--button-primary-text-default)] border-0 hover:opacity-90 cursor-pointer',
    'primary-alt': disabled
      ? 'bg-[var(--button-primary-alt-bg-default)] text-[var(--color-text-disabled)] border-0 cursor-not-allowed'
      : 'bg-[var(--button-primary-alt-bg-default)] text-[var(--button-primary-alt-text-default)] border-0 hover:opacity-90 cursor-pointer',
    secondary: disabled
      ? 'bg-transparent border border-[var(--button-secondary-border-disabled)] text-[var(--button-secondary-text-disabled)] cursor-not-allowed'
      : 'bg-transparent border border-[var(--button-secondary-border-default)] text-[var(--button-secondary-text-default)] hover:bg-[var(--color-bg-default)] cursor-pointer',
    tertiary: disabled
      ? 'bg-transparent border-0 text-[var(--button-tertiary-text-disabled)] cursor-not-allowed'
      : 'bg-transparent border-0 text-[var(--button-tertiary-text-default)] hover:underline cursor-pointer',
  };

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-[9999px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0 flex items-center">{icon}</span>}
      <span className="truncate">{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0 flex items-center">{icon}</span>}
    </button>
  );
};
