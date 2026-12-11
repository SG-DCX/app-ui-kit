import React from 'react';

/** Trois types DCX : primaire (plein), secondaire (contour), tertiaire (texte + pictogramme). */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
/** Deux tailles fixes, jamais modifiées par le texte : lg = 248 × 48 ; sm = 120 × 36. */
export type ButtonSize = 'lg' | 'sm';
/** default = rouge (primaire, tertiaire) ou gris foncé (secondaire) ; inverse = blanc, sur fond sombre. */
export type ButtonTone = 'default' | 'inverse';

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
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

/** Nombre maximum de caractères du libellé : le texte n'est jamais coupé, le bouton jamais élargi. */
export const BUTTON_MAX_CHARS: Record<ButtonSize, number> = { lg: 22, sm: 10 };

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
  const widthClass = isTertiary ? 'w-fit max-w-full' : size === 'lg' ? 'w-[var(--button-lg-width)] shrink-0' : 'w-[var(--button-sm-width)] shrink-0';
  if (!isTertiary && import.meta.env?.DEV) {
    const text = React.Children.toArray(children).filter((c) => typeof c === 'string' || typeof c === 'number').join('').trim();
    if (text.length > BUTTON_MAX_CHARS[size]) {
      console.warn(`[LibappButton] « ${text} » dépasse ${BUTTON_MAX_CHARS[size]} caractères (taille ${size}) : raccourcir le libellé.`);
    }
  }
  const sizing = isTertiary ? 'min-h-[24px] px-0 text-[16px]' : sizeClasses[size];

  return (
    <button
      ref={ref}
      type="button"
      data-variant={variant}
      data-size={isTertiary ? undefined : size}
      data-tone={tone}
      className={`inline-flex cursor-pointer flex-nowrap whitespace-nowrap items-center justify-center gap-2 rounded-[var(--button-radius)] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2 ${sizing} ${widthClass} ${variantClasses[variant][tone]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span aria-hidden="true" className="shrink-0 flex flex-nowrap items-center">{icon}</span>}
    </button>
  );
});
LibappButton.displayName = "LibappButton";
