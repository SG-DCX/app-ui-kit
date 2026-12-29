import React from 'react';

export type ButtonLinkStatusIcon = 'Inactive' | 'Left' | 'Right';
export type ButtonIconType = 'pictogram' | 'arrow';
export type ButtonLinkTheme = 'Default' | 'Dark';

export interface LibappButtonLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  statusIcon?: ButtonLinkStatusIcon;
  theme?: ButtonLinkTheme;
  icon?: React.ReactNode;
  /** 'arrow' : flèche/chevron 16 px à 4 px du texte ; 'pictogram' : 24 px à 8 px. */
  iconType?: ButtonIconType;
}

export const LibappButtonLink = React.forwardRef<HTMLButtonElement, LibappButtonLinkProps>(({
  label,
  statusIcon = 'Inactive',
  theme = 'Default',
  icon,
  iconType = 'pictogram',
  className = '',
  ...props
}, ref) => {
  const colorClass =
    theme === 'Dark'
      ? 'text-[var(--buttonlink-dark-text)]'
      : 'text-[var(--buttonlink-default-text)]';

  const box = iconType === 'arrow' ? 'w-[var(--button-arrow-size)] h-[var(--button-arrow-size)]' : 'size-[var(--size-icon-24)]';
  const gap = iconType === 'arrow' ? 'gap-[var(--button-arrow-gap)]' : 'gap-[var(--button-icon-gap)]';

  return (
    <button
      ref={ref}
      type="button"
      style={{ fontFamily: "var(--font-body)" }}
      className={`inline-flex min-w-0 max-w-full flex-nowrap whitespace-nowrap items-center justify-center ${gap} min-h-[var(--buttonlink-min-height)] p-0 bg-transparent border-0 text-[length:var(--font-size-16)] font-semibold cursor-pointer focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--offset-focus-text)] focus-visible:outline-current rounded-[var(--buttonlink-focus-radius)] ${colorClass} ${className}`}
      {...props}
    >
      {statusIcon === 'Left' && icon && (
        <span aria-hidden="true" className={`${box} flex items-center justify-center shrink-0`} data-icon-type={iconType}>
          {icon}
        </span>
      )}
      <span className="underline">{label}</span>
      {statusIcon === 'Right' && icon && (
        <span aria-hidden="true" className={`${box} flex items-center justify-center shrink-0`} data-icon-type={iconType}>
          {icon}
        </span>
      )}
    </button>
  );
});
LibappButtonLink.displayName = "LibappButtonLink";
