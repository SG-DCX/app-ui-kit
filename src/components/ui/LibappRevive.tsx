import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import {
  REVIVE_PLACEMENTS,
  resolveRevive,
  type RevivePlacement,
} from '@/lib/revive-rules';

export interface LibappReviveProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** 136 px de haut au minimum ; accueil : largeur 316 px ; connexion / carte : pleine largeur. */
  placement?: RevivePlacement;
  /** URL du visuel (87 px de large, toute la hauteur). Sans visuel : variante C. */
  visualSrc?: string | undefined;
  tag?: string | undefined;
  title: string;
  /** Mots du titre, à l'identique, affichés en rouge. */
  highlight?: string | undefined;
  subtitle?: string | undefined;
  /** Mention légale (variante C uniquement). */
  legal?: string | undefined;
  /** Libellé du bouton d'action (variante A uniquement). */
  cta?: string | undefined;
  onAction?: () => void;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const body = 'font-[family-name:var(--revive-body-font)] text-[length:var(--font-size-14)] leading-[var(--line-height-22)]';

export const LibappRevive = React.forwardRef<HTMLElement, LibappReviveProps>(
  (
    {
      placement = 'accueil',
      visualSrc,
      tag,
      title,
      highlight,
      subtitle,
      legal,
      cta,
      onAction,
      onDismiss,
      dismissLabel,
      className = '',
      ...rest
    },
    ref,
  ) => {
    const shown = resolveRevive({ hasVisual: !!visualSrc, tag, title, highlight, subtitle, legal, cta });
    const home = placement === 'accueil';
    const closable = REVIVE_PLACEMENTS[placement].closable && !!onDismiss;
    const at = shown.highlight ? shown.title.indexOf(shown.highlight) : -1;
    const titleLines = home ? (!shown.hasVisual ? 'line-clamp-1' : shown.subtitle ? 'line-clamp-2' : 'line-clamp-3') : '';

    return (
      <article
        ref={ref}
        data-variant={shown.hasVisual ? (shown.tag ? 'B' : 'A') : 'C'}
        className={`relative flex min-h-[var(--revive-height)] shrink-0 overflow-hidden rounded-[var(--revive-radius)] bg-[var(--revive-bg)] text-[var(--revive-text)] shadow-[var(--revive-shadow)] ${
          home ? 'w-[var(--revive-home-width)]' : 'w-full'
        } ${className}`}
        {...rest}
      >
        {shown.hasVisual && (
          <img src={visualSrc} alt="" className="w-[var(--revive-visual-width)] shrink-0 self-stretch object-cover" />
        )}
        <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-[var(--spacing-4)] p-[var(--revive-padding)] pr-[calc(var(--revive-padding)+var(--revive-close-zone))]">
          {shown.tag && (
            <span className="max-w-full rounded-[var(--radius-4)] bg-[var(--revive-tag-bg)] px-[var(--spacing-8)] font-[family-name:var(--revive-body-font)] text-[length:var(--font-size-14)] font-semibold leading-[var(--line-height-20)] text-[var(--revive-tag-text)]">
              {shown.tag}
            </span>
          )}
          <h3 className={`w-full font-[family-name:var(--revive-title-font)] text-[length:var(--font-size-14)] font-bold leading-[var(--line-height-22)] ${titleLines}`}>
            {at < 0 ? (
              shown.title
            ) : (
              <>
                {shown.title.slice(0, at)}
                <span className="text-[var(--revive-highlight-text)]">{shown.highlight}</span>
                {shown.title.slice(at + shown.highlight.length)}
              </>
            )}
          </h3>
          {shown.subtitle && <p className={`w-full text-[var(--revive-subtitle-text)] ${body} ${home ? 'line-clamp-1' : ''}`}>{shown.subtitle}</p>}
          {shown.legal && <p className={`w-full text-[var(--revive-subtitle-text)] ${body} ${home ? 'line-clamp-2' : ''}`}>{shown.legal}</p>}
          {shown.cta && (
            <button
              type="button"
              onClick={onAction}
              className="libapp-focus-text flex items-center gap-[var(--spacing-4)] whitespace-nowrap rounded-[var(--radius-pill)] font-[family-name:var(--revive-body-font)] text-[length:var(--font-size-16)] font-semibold leading-[var(--line-height-24)] text-[var(--revive-cta-text)] "
            >
              {shown.cta}
              <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden="true" className="shrink-0" />
            </button>
          )}
        </div>
        {closable && (
          <button
            type="button"
            aria-label={dismissLabel ?? `Fermer : ${shown.title}`}
            onClick={onDismiss}
            className="libapp-focus-icon absolute right-[var(--spacing-8)] top-[var(--spacing-8)] flex h-[var(--revive-close-zone)] w-[var(--revive-close-zone)] items-center justify-center rounded-[var(--radius-pill)] text-[var(--revive-text)] "
          >
            <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--revive-close-cross)]" />
          </button>
        )}
      </article>
    );
  },
);
LibappRevive.displayName = 'LibappRevive';
