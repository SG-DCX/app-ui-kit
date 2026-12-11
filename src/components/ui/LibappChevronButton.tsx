import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappChevronButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export const LibappChevronButton = React.forwardRef<HTMLButtonElement, LibappChevronButtonProps>(({
  label,
  className = '',
  ...props
}, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
      className={`inline-flex min-w-0 max-w-full flex-nowrap whitespace-nowrap items-center gap-[8px] min-h-[24px] bg-transparent border-0 p-0 text-[16px] font-semibold text-[var(--chevronbutton-text-default)] cursor-pointer hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded ${className}`}
      {...props}
    >
      <span className="min-w-0 truncate">{label}</span>
      <AppIcon name="chevron-down" className="w-[24px] h-[24px] -rotate-90 text-[var(--chevronbutton-icon-default)] shrink-0" />
    </button>
  );
});
LibappChevronButton.displayName = "LibappChevronButton";
