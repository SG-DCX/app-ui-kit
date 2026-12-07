import React from 'react';

export type ButtonLinkStatusIcon = 'Inactive' | 'Left' | 'Right';
export type ButtonLinkTheme = 'Default' | 'Dark';

export interface LibappButtonLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  statusIcon?: ButtonLinkStatusIcon;
  theme?: ButtonLinkTheme;
  icon?: React.ReactNode;
}

export const LibappButtonLink: React.FC<LibappButtonLinkProps> = ({
  label,
  statusIcon = 'Inactive',
  theme = 'Default',
  icon,
  className = '',
  ...props
}) => {
  const colorClass =
    theme === 'Dark'
      ? 'text-[var(--buttonlink-dark-text)]'
      : 'text-[var(--buttonlink-default-text)]';

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-[8px] min-h-[24px] px-1 bg-transparent border-0 text-[16px] font-semibold cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-current rounded ${colorClass} ${className}`}
      {...props}
    >
      {statusIcon === 'Left' && icon && (
        <span className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
          {icon}
        </span>
      )}
      <span>{label}</span>
      {statusIcon === 'Right' && icon && (
        <span className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
          {icon}
        </span>
      )}
    </button>
  );
};
