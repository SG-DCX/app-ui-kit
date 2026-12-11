import React from 'react';

export type ButtonVariant = 'primary' | 'primary-alt' | 'secondary' | 'tertiary';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type ButtonWidth = 'standard' | 'fill' | 'hug';

export interface LibappButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Fill occupe la largeur disponible ; hug suit le contenu, sans dépasser son parent. */
  width?: ButtonWidth;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const LibappButton = React.forwardRef<HTMLButtonElement, LibappButtonProps>(({
  variant = 'primary',
  size = 'lg',
  width = 'standard',
  icon,
  iconPosition = 'left',
  disabled: _disabled,
  children,
  className = '',
  ...props
}, ref) => {
  // RAAM / DCX : jamais de bouton désactivé, la prop `disabled` est ignorée.
  const disabled = false;
  const sizeClasses: Record<ButtonSize, string> = {
    lg: 'h-[48px] px-5 text-[16px]',
    md: 'h-[40px] px-4 text-[16px]',
    sm: 'h-[34px] px-4 text-[14px]',
    xs: 'min-h-[24px] px-2 text-[14px]',
  };

  const widthClasses: Record<ButtonWidth, string> = {
    standard: size === 'lg' || size === 'md' ? 'w-full max-w-[240px]' : size === 'sm' ? 'w-fit min-w-[min(120px,100%)] max-w-full' : 'w-fit max-w-full',
    fill: 'w-full max-w-full',
    hug: 'w-fit max-w-full',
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
      ref={ref}
      type="button"
      className={`inline-flex min-w-0 flex-nowrap whitespace-nowrap items-center justify-center gap-2 rounded-[var(--button-radius)] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${sizeClasses[size]} ${widthClasses[width]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
      <span className="min-w-0 truncate">{children}</span>
      {icon && iconPosition === 'right' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
    </button>
  );
});
LibappButton.displayName = "LibappButton";
