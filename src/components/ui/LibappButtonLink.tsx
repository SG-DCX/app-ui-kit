import React from 'react';

export type ButtonLinkStatusIcon = 'Inactive' | 'Left' | 'Right';
export type ButtonLinkTheme = 'Default' | 'Dark';

export interface LibappButtonLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  statusIcon?: ButtonLinkStatusIcon;
  theme?: ButtonLinkTheme;
  icon?: React.ReactNode;
}

export const LibappButtonLink = React.forwardRef<HTMLButtonElement, LibappButtonLinkProps>(({
  label,
  statusIcon = 'Inactive',
  theme = 'Default',
  icon,
  className = '',
  ...props
}, ref) => {
  const colorClass =
    theme === 'Dark'
      ? 'text-[var(--buttonlink-dark-text)]'
      : 'text-[var(--buttonlink-default-text)]';

  return (
    <button
      ref={ref}
      type="button"
      style={{ fontFamily: "var(--font-body)" }}
      className={`inline-flex min-w-0 max-w-full flex-nowrap whitespace-nowrap items-center justify-center gap-[8px] min-h-[24px] p-0 bg-transparent border-0 text-[16px] font-semibold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-current rounded ${colorClass} ${className}`}
      {...props}
    >
      {statusIcon === 'Left' && icon && (
        <span aria-hidden="true" className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
          {icon}
        </span>
      )}
      <span className="min-w-0 truncate underline">{label}</span>
      {statusIcon === 'Right' && icon && (
        <span aria-hidden="true" className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
          {icon}
        </span>
      )}
    </button>
  );
});
LibappButtonLink.displayName = "LibappButtonLink";
