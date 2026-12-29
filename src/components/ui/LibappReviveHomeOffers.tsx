import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { formatFrenchSpacing } from '@/lib/revive-rules';

export type ReviveHomeOffersVariant = 'banner' | 'offer';

export interface LibappReviveHomeOffersProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** banner : bandeau bord à bord de l'accueil, empilé sous 340 px ; offer : version compacte (56 px), carte cliquable dans les marges. */
  variant?: ReviveHomeOffersVariant;
  /** 28 caractères max, obligatoire. */
  title?: string;
  /** Mots du titre, à l'identique, affichés en rouge (offer uniquement). */
  highlight?: string;
  /** 30 caractères max, facultatif (banner uniquement). */
  subtitle?: string;
  /** Libellé du bouton rouge, 12 caractères max (banner uniquement). */
  ctaLabel?: string;
  onAction?: () => void;
  /** Croix de fermeture facultative, en haut à droite (banner uniquement). */
  onDismiss?: () => void;
  dismissLabel?: string;
}

const titleText = 'font-[family-name:var(--revive-title-font)] text-[length:var(--font-size-14)] font-bold leading-[var(--line-height-22)] text-[var(--color-text-primary)]';
const focus = 'focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

/** « Les offres du moment » : bandeau de l'accueil ou carte d'accès aux offres. */
export const LibappReviveHomeOffers = React.forwardRef<HTMLDivElement, LibappReviveHomeOffersProps>(({
  variant = 'banner',
  title = 'Les offres du moment',
  highlight = 'Les offres',
  subtitle = 'Découvrez vos avantages',
  ctaLabel = "J'en profite",
  onAction,
  onDismiss,
  dismissLabel = 'Fermer les offres du moment',
  className = '',
  ...props
}, ref) => {
  const heading = formatFrenchSpacing(title);

  if (variant === 'offer') {
    const mark = formatFrenchSpacing(highlight);
    const at = mark ? heading.indexOf(mark) : -1;
    return (
      <div ref={ref} {...props} data-variant="offer" className={`w-full ${className}`}>
        <button
          type="button"
          onClick={onAction}
          className={`flex min-h-[var(--min-height-56)] w-full cursor-pointer items-center gap-[var(--spacing-16)] rounded-[var(--revive-radius)] border-0 bg-[var(--revive-bg)] p-[var(--revive-padding)] text-left shadow-[var(--revive-shadow)] ${focus} focus-visible:outline-[var(--color-border-brand-default)]`}
        >
          <AppIcon name="gift" size={24} aria-hidden="true" className="shrink-0 text-[var(--color-icon-primary)]" />
          <span className={`min-w-0 flex-1 ${titleText}`}>
            {at < 0 ? heading : (
              <>
                {heading.slice(0, at)}
                <span className="text-[var(--revive-highlight-text)]">{mark}</span>
                {heading.slice(at + mark.length)}
              </>
            )}
          </span>
          <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden="true" className="shrink-0 text-[var(--color-icon-secondary)]" />
        </button>
      </div>
    );
  }

  return (
    <div ref={ref} {...props} data-variant="banner" className={`@container relative w-full bg-[var(--reviveoffers-bg)] ${className}`}>
      <div
        className={`flex min-h-[var(--reviveoffers-height)] max-w-[calc(var(--reviveoffers-max-content)+2*var(--revive-padding))] items-center gap-[var(--spacing-8)] px-[var(--revive-padding)] py-[var(--spacing-8)] @max-[340px]:flex-col @max-[340px]:items-start ${onDismiss ? 'pr-[calc(var(--revive-padding)+var(--revive-close-zone))]' : ''}`}
      >
        <div className="min-w-0 flex-1 @max-[340px]:w-full @max-[340px]:flex-none">
          <h3 className={`m-0 ${titleText}`}>{heading}</h3>
          {subtitle && (
            <p className="m-0 font-[family-name:var(--revive-body-font)] text-[length:var(--font-size-14)] leading-[var(--line-height-22)] text-[var(--color-text-secondary)]">
              {formatFrenchSpacing(subtitle)}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onAction}
          className={`min-h-[var(--button-sm-height)] min-w-[var(--button-sm-width)] shrink-0 cursor-pointer whitespace-nowrap rounded-[var(--button-radius)] border-0 bg-[var(--reviveoffers-cta-bg)] px-[var(--button-sm-padding-x)] font-[family-name:var(--revive-body-font)] text-[length:var(--font-size-16)] font-semibold leading-[var(--line-height-24)] text-[var(--reviveoffers-cta-text)] ${focus} focus-visible:outline-[var(--reviveoffers-cta-bg)]`}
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
  );
});
LibappReviveHomeOffers.displayName = 'LibappReviveHomeOffers';
