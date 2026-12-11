import React from 'react';
import { Gift } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButton } from './LibappButton';

export interface LibappReviveHomeOffersProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  variant?: 'with-button' | 'with-chevron';
  ctaLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const LibappReviveHomeOffers = React.forwardRef<HTMLDivElement, LibappReviveHomeOffersProps>(({
  title = 'Les offres du moment',
  subtitle = 'Découvrez vos avantages',
  variant = 'with-button',
  ctaLabel = "J'en profite",
  onAction,
  className = '',
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      {...props}
      onClick={variant === 'with-chevron' ? onAction : undefined}
      className={`w-full bg-[var(--reviveoffers-bg)] p-3.5 flex items-center justify-between gap-3 shadow-[var(--shadow-elevated)] ${
        variant === 'with-chevron' ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-full bg-[var(--color-bg-surface)] flex items-center justify-center text-[var(--color-icon-brand-default)] shrink-0">
          <Gift className="w-5 h-5" />
        </div>

        <div className="min-w-0">
          <h3
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className="text-[14px] font-bold text-[var(--color-text-primary)] m-0 truncate"
          >
            {title}
          </h3>
          <p
            style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
            className="text-[14px] text-[var(--color-text-secondary)] m-0 truncate"
          >
            {subtitle}
          </p>
        </div>
      </div>

      {variant === 'with-button' ? (
        <LibappButton
          variant="primary"
          size="sm"
          onClick={onAction}
          width="hug" className="shrink-0"
        >
          {ctaLabel}
        </LibappButton>
      ) : (
        <AppIcon name="chevron-down" className="w-5 h-5 -rotate-90 text-[var(--color-icon-secondary)] shrink-0" />
      )}
    </div>
  );
});
LibappReviveHomeOffers.displayName = 'LibappReviveHomeOffers';
