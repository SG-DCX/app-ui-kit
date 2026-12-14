import React from 'react';
import { ChevronRight } from 'lucide-react';
import {
  REVIVE_PLACEMENTS,
  resolveRevive,
  type RevivePlacement,
} from '@/lib/revive-rules';

export interface LibappReviveProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** accueil : 316 × 136 fixe ; connexion / carte : pleine largeur, hauteur min. 136. */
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

const body = 'font-[family-name:var(--revive-body-font)] text-[14px] leading-[22px]';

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
        className={`relative flex overflow-hidden rounded-[var(--revive-radius)] bg-[var(--revive-bg)] text-[var(--revive-text)] shadow-[var(--revive-shadow)] ${
          home ? 'h-[var(--revive-height)] w-[var(--revive-home-width)] shrink-0' : 'min-h-[var(--revive-height)] w-full'
        } ${className}`}
        {...rest}
      >
        {shown.hasVisual && (
          <img src={visualSrc} alt="" className="w-[var(--revive-visual-width)] shrink-0 self-stretch object-cover" />
        )}
        <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-1 p-[var(--revive-padding)] pr-[calc(var(--revive-padding)+var(--revive-close-zone))]">
          {shown.tag && (
            <span className="max-w-full rounded-[4px] bg-[var(--revive-tag-bg)] px-2 font-[family-name:var(--revive-body-font)] text-[14px] font-semibold leading-[20px] text-[var(--revive-tag-text)]">
              {shown.tag}
            </span>
          )}
          <h3 className={`w-full font-[family-name:var(--revive-title-font)] text-[14px] font-bold leading-[22px] ${titleLines}`}>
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
              className="flex items-center gap-1 whitespace-nowrap rounded-[4px] font-[family-name:var(--revive-body-font)] text-[16px] font-semibold leading-[24px] text-[var(--revive-cta-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--revive-cta-text)]"
            >
              {shown.cta}
              <ChevronRight aria-hidden className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </button>
          )}
        </div>
        {closable && (
          <button
            type="button"
            aria-label={dismissLabel ?? `Fermer : ${shown.title}`}
            onClick={onDismiss}
            className="absolute right-2 top-2 flex h-[var(--revive-close-zone)] w-[var(--revive-close-zone)] items-center justify-center rounded-full text-[var(--revive-text)] focus-visible:outline-2 focus-visible:outline-[var(--revive-text)]"
          >
            <svg aria-hidden viewBox="0 0 10 10" className="h-[var(--revive-close-cross)] w-[var(--revive-close-cross)]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="M1 1l8 8M9 1l-8 8" />
            </svg>
          </button>
        )}
      </article>
    );
  },
);
LibappRevive.displayName = 'LibappRevive';
