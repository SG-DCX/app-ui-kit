import React from 'react';

/** Trois types DCX : primaire (plein), secondaire (contour), tertiaire (texte + pictogramme). */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
/** Deux tailles : lg = 48 px de haut, 240 px max ; sm = 36 px de haut, 120 px. */
export type ButtonSize = 'lg' | 'sm';
export type ButtonWidth = 'standard' | 'fill' | 'hug';
/** default = rouge (primaire, tertiaire) ou gris foncé (secondaire) ; inverse = blanc, sur fond sombre. */
export type ButtonTone = 'default' | 'inverse';

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  /** Fill occupe la largeur disponible ; hug suit le contenu, sans dépasser son parent. */
  width?: ButtonWidth;
  tone?: ButtonTone;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

interface FilledButtonProps extends BaseButtonProps {
  variant?: 'primary' | 'secondary';
  icon?: React.ReactNode;
}

interface TertiaryButtonProps extends BaseButtonProps {
  variant: 'tertiary';
  /** Pictogramme obligatoire (accessibilité), à gauche ou à droite. */
  icon: React.ReactNode;
}

export type LibappButtonProps = FilledButtonProps | TertiaryButtonProps;

const sizeClasses: Record<ButtonSize, string> = {
  lg: 'h-[var(--button-lg-height)] px-5 text-[16px]',
  sm: 'h-[var(--button-sm-height)] px-4 text-[16px]',
};

const variantClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    default: 'bg-[var(--button-primary-bg-default)] text-[var(--button-primary-text-default)] border-0 hover:opacity-90',
    inverse: 'bg-[var(--button-primary-inverse-bg)] text-[var(--button-primary-inverse-text)] border-0 hover:opacity-90',
  },
  secondary: {
    default: 'bg-transparent border border-[var(--button-secondary-border-default)] text-[var(--button-secondary-text-default)]',
    inverse: 'bg-transparent border border-[var(--button-secondary-inverse-border)] text-[var(--button-secondary-inverse-text)]',
  },
  tertiary: {
    default: 'bg-transparent border-0 text-[var(--button-tertiary-text-default)] hover:underline',
    inverse: 'bg-transparent border-0 text-[var(--button-tertiary-inverse-text)] hover:underline',
  },
};

export const LibappButton = React.forwardRef<HTMLButtonElement, LibappButtonProps>(({
  variant = 'primary',
  size = 'lg',
  width = 'standard',
  tone = 'default',
  icon,
  iconPosition = 'left',
  disabled: _disabled,
  children,
  className = '',
  ...props
}, ref) => {
  // RAAM / DCX : jamais de bouton désactivé, la prop `disabled` est ignorée.
  const isTertiary = variant === 'tertiary';
  const widthClasses: Record<ButtonWidth, string> = {
    standard: isTertiary ? 'w-fit max-w-full' : size === 'lg' ? 'w-full max-w-[var(--button-lg-max-width)]' : 'w-[var(--button-sm-width)] max-w-full',
    fill: 'w-full max-w-full',
    hug: 'w-fit max-w-full',
  };
  const sizing = isTertiary ? 'min-h-[24px] px-0 text-[16px]' : sizeClasses[size];

  return (
    <button
      ref={ref}
      type="button"
      data-variant={variant}
      data-size={isTertiary ? undefined : size}
      data-tone={tone}
      className={`inline-flex min-w-0 cursor-pointer flex-nowrap whitespace-nowrap items-center justify-center gap-2 rounded-[var(--button-radius)] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${sizing} ${widthClasses[width]} ${variantClasses[variant][tone]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
      <span className="min-w-0 truncate">{children}</span>
      {icon && iconPosition === 'right' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
    </button>
  );
});
LibappButton.displayName = "LibappButton";
