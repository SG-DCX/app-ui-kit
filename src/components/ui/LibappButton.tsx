import React from 'react';

/** Trois types DCX : primaire (plein), secondaire (contour), tertiaire (texte + pictogramme). */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
/** Deux tailles fixes, jamais modifiées par le texte : lg = 248 × 48 ; sm = 120 × 36. */
export type ButtonSize = 'lg' | 'sm';
/** default = rouge (primaire, tertiaire) ou gris foncé (secondaire) ; inverse = blanc, sur fond sombre. */
export type ButtonTone = 'default' | 'inverse';

/** 'arrow' : flèche/chevron 16 px à 4 px du texte ; 'pictogram' : 8 px. */
export type ButtonIconType = 'pictogram' | 'arrow';

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  tone?: ButtonTone;
  iconPosition?: 'left' | 'right';
  iconType?: ButtonIconType;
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
  lg: 'h-[var(--button-lg-height)] px-[var(--button-lg-padding-x)] text-[length:var(--font-size-16)]',
  sm: 'h-[var(--button-sm-height)] px-[var(--button-sm-padding-x)] text-[length:var(--font-size-16)]',
};

const variantClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    default: 'bg-[var(--button-primary-bg-default)] text-[var(--button-primary-text-default)] border-0 hover:opacity-90',
    inverse: 'bg-[var(--button-primary-inverse-bg)] text-[var(--button-primary-inverse-text)] border-0 hover:opacity-90',
  },
  secondary: {
    default: 'bg-transparent border-[length:var(--button-border-width)] border-[var(--button-secondary-border-default)] text-[var(--button-secondary-text-default)]',
    inverse: 'bg-transparent border-[length:var(--button-border-width)] border-[var(--button-secondary-inverse-border)] text-[var(--button-secondary-inverse-text)]',
  },
  tertiary: {
    default: 'bg-transparent border-0 text-[var(--button-tertiary-text-default)] hover:underline',
    inverse: 'bg-transparent border-0 text-[var(--button-tertiary-inverse-text)] hover:underline',
  },
};

/** Focus : anneau rouge sur fond clair ; anneau blanc sur fond rouge ou sombre, le fond restant visible dans l'intervalle. */
const focusClasses: Record<ButtonTone, string> = {
  default: 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] focus-visible:ring-offset-2',
  inverse: 'focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--focus-ring-offset)] focus-visible:outline-[var(--color-border-inverse)]',
};

/** Tertiaire : sans fond ni contour, l'anneau s'écarte de 4 px pour ne pas serrer le texte. */
const tertiaryFocusClasses: Record<ButtonTone, string> = {
  default: 'focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--offset-focus-text)] focus-visible:outline-[var(--color-border-brand-default)]',
  inverse: 'focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--offset-focus-text)] focus-visible:outline-[var(--color-border-inverse)]',
};

export const LibappButton = React.forwardRef<HTMLButtonElement, LibappButtonProps>(({
  variant = 'primary',
  size = 'lg',
  tone = 'default',
  icon,
  iconPosition = 'left',
  iconType = 'pictogram',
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
  const gap = iconType === 'arrow' ? 'gap-[var(--button-arrow-gap)]' : 'gap-[var(--button-icon-gap)]';
  const iconBox = iconType === 'arrow' ? 'w-[var(--button-arrow-size)] h-[var(--button-arrow-size)] justify-center' : '';
  const sizing = isTertiary ? 'min-h-[var(--size-control-24)] px-0 text-[length:var(--font-size-16)]' : sizeClasses[size];

  return (
    <button
      ref={ref}
      type="button"
      data-variant={variant}
      data-size={isTertiary ? undefined : size}
      data-tone={tone}
      className={`inline-flex cursor-pointer flex-nowrap whitespace-nowrap items-center justify-center ${gap} rounded-[var(--button-radius)] font-semibold transition-all ${isTertiary ? tertiaryFocusClasses[tone] : focusClasses[tone]} ${sizing} ${widthClass} ${variantClasses[variant][tone]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span aria-hidden="true" className={`shrink-0 flex flex-nowrap items-center ${iconBox}`} data-icon-type={iconType}>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span aria-hidden="true" className={`shrink-0 flex flex-nowrap items-center ${iconBox}`} data-icon-type={iconType}>{icon}</span>}
    </button>
  );
});
LibappButton.displayName = "LibappButton";
