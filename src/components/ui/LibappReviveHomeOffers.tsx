import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { formatFrenchSpacing } from '@/lib/revive-rules';

export interface LibappReviveHomeOffersProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 28 caractères max, obligatoire. */
  title?: string;
  /** 30 caractères max, facultatif ; retiré sur petit écran. */
  subtitle?: string;
  /** Libellé du bouton rouge arrondi, 14 caractères max. */
  ctaLabel?: string;
  onAction?: () => void;
  /** Croix de fermeture facultative, en haut à droite. */
  onDismiss?: () => void;
  dismissLabel?: string;
}

/** Bannière « Les offres du moment » : 76 px, bord à bord, sans ombre ni pictogramme. */
export const LibappReviveHomeOffers = React.forwardRef<HTMLDivElement, LibappReviveHomeOffersProps>(({
  title = 'Les offres du moment',
  subtitle = 'Découvrez vos avantages',
  ctaLabel = "J'en profite",
  onAction,
  onDismiss,
  dismissLabel = 'Fermer les offres du moment',
  className = '',
  ...props
}, ref) => (
  <div
    ref={ref}
    {...props}
    className={`@container relative flex h-[var(--reviveoffers-height)] w-full items-center bg-[var(--reviveoffers-bg)] px-[var(--revive-padding)] ${onDismiss ? 'pr-[calc(var(--revive-padding)+var(--revive-close-zone))]' : ''} ${className}`}
  >
    <div className="flex min-w-0 flex-1 items-center gap-2 max-w-[var(--reviveoffers-max-content)]">
      <div className="min-w-0 flex-1">
        <h3 className="m-0 line-clamp-1 @max-[340px]:line-clamp-2 font-[family-name:var(--revive-title-font)] text-[14px] font-bold leading-[22px] text-[var(--color-text-primary)]">
          {formatFrenchSpacing(title)}
        </h3>
        {subtitle && (
          <p className="m-0 truncate @max-[340px]:hidden font-[family-name:var(--revive-body-font)] text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
            {formatFrenchSpacing(subtitle)}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={onAction}
        className="shrink-0 whitespace-nowrap rounded-full bg-[var(--reviveoffers-cta-bg)] px-[var(--spacing-16)] py-2 font-[family-name:var(--revive-body-font)] text-[16px] font-semibold leading-[24px] text-[var(--reviveoffers-cta-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--reviveoffers-cta-bg)]"
      >
        {formatFrenchSpacing(ctaLabel)}
      </button>
    </div>
    {onDismiss && (
      <button
        type="button"
        aria-label={dismissLabel}
        onClick={onDismiss}
        className="absolute right-2 top-2 flex h-[var(--revive-close-zone)] w-[var(--revive-close-zone)] items-center justify-center rounded-full text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-text-primary)]"
      >
        <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--revive-close-cross)]" />
      </button>
    )}
  </div>
));
LibappReviveHomeOffers.displayName = 'LibappReviveHomeOffers';
