import React from 'react';

export type QuickaccessStyle = 'Secondary' | 'Tertiary';
export type QuickaccessSize = 48 | 56;

export interface LibappQuickaccessProps {
  label: string;
  icon: React.ReactNode;
  variantStyle?: QuickaccessStyle;
  size?: QuickaccessSize;
  onClick?: () => void;
  className?: string;
}

export const LibappQuickaccess: React.FC<LibappQuickaccessProps> = ({
  label,
  icon,
  variantStyle = 'Secondary',
  size = 48,
  onClick,
  className = '',
}) => {
  const isLarge = size === 56;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-[58px] ${
        isLarge ? 'h-[88px]' : 'h-[78px]'
      } flex flex-col items-center justify-start gap-[8px] bg-transparent border-0 p-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded-lg ${className}`}
    >
      <span
        className={`flex items-center justify-center rounded-full shadow-[var(--quickaccess-shadow)] transition-transform group-hover:scale-105 ${
          isLarge ? 'w-[56px] h-[56px]' : 'w-[48px] h-[48px]'
        } ${
          variantStyle === 'Tertiary'
            ? 'bg-[var(--color-bg-brand-light)] text-[var(--quickaccess-icon-default)]'
            : 'bg-[var(--quickaccess-bg-default)] text-[var(--quickaccess-icon-default)]'
        }`}
      >
        <span className={isLarge ? 'w-[32px] h-[32px] flex items-center justify-center' : 'w-[24px] h-[24px] flex items-center justify-center'}>
          {icon}
        </span>
      </span>

      <span
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className={`w-full text-center font-semibold text-[var(--quickaccess-text-default)] truncate leading-tight ${
          isLarge ? 'text-[16px]' : 'text-[14px]'
        }`}
      >
        {label}
      </span>
    </button>
  );
};
