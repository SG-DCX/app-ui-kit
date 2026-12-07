import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface LibappChevronButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export const LibappChevronButton: React.FC<LibappChevronButtonProps> = ({
  label,
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
      className={`inline-flex items-center gap-[8px] min-h-[24px] bg-transparent border-0 p-0 text-[16px] font-semibold text-[var(--chevronbutton-text-default)] cursor-pointer hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded ${className}`}
      {...props}
    >
      <span>{label}</span>
      <ChevronRight
        className="w-[24px] h-[24px] text-[var(--chevronbutton-icon-default)] shrink-0"
        strokeWidth={2}
      />
    </button>
  );
};
