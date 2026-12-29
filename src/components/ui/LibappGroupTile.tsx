import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { cn } from '@/lib/utils';

export interface LibappGroupTileItem {
  title: string;
  subtitle?: string;
  visual?: React.ReactNode;
  onClick?: () => void;
}

export interface LibappGroupTileProps extends React.HTMLAttributes<HTMLUListElement> {
  /** 2 à 7 tuiles (Number Tile: 02 → 07). */
  items: LibappGroupTileItem[];
  /** Affiche le visuel 49×49 à gauche (Show visuel). */
  showVisual?: boolean;
  /** Affiche le texte descriptif (Show text). */
  showText?: boolean;
  /** Surface du visuel : carré bleu clair par défaut ou pictogramme seul pour Profil. */
  visualVariant?: 'surface' | 'plain';
  className?: string;
  'aria-label'?: string;
}

/** Libapp_GroupTile : carte unique regroupant 2 à 7 tuiles navigables séparées par un filet. */
export const LibappGroupTile = React.forwardRef<HTMLUListElement, LibappGroupTileProps>(function LibappGroupTile({
  items,
  showVisual = true,
  showText = true,
  visualVariant = 'surface',
  className = '',
  'aria-label': ariaLabel,
  ...props
}, ref) {
  const list = items.slice(0, 7);
  return (
    <ul
      {...props}
      ref={ref}
      aria-label={ariaLabel}
      className={cn('w-full max-w-[var(--grouptile-width)] px-[var(--grouptile-padding)] rounded-[var(--grouptile-radius)] bg-[var(--grouptile-bg)] shadow-[var(--grouptile-shadow)]', className)}
    >
      {list.map((item, i) => (
        <li key={`${item.title}-${i}`} className={i > 0 ? 'border-t-[length:var(--grouptile-divider-width)] border-[var(--grouptile-divider-color)]' : ''}>
          <button
            type="button"
            onClick={item.onClick}
            className="w-full min-h-[var(--grouptile-visual-size)] py-[var(--grouptile-padding)] flex items-center gap-[var(--grouptile-gap)] text-left rounded-[var(--grouptile-radius)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--grouptile-focus-ring)]"
          >
            {showVisual && (
              <span className={cn('shrink-0 text-[var(--grouptile-visual-icon)] flex items-center justify-center', visualVariant === 'plain' ? 'size-[var(--icon-size-24)] [&>svg]:w-[var(--icon-size-24)] [&>svg]:h-[var(--icon-size-24)]' : 'size-[var(--grouptile-visual-size)] [&>svg]:w-[var(--icon-size-32)] [&>svg]:h-[var(--icon-size-32)] rounded-[var(--grouptile-radius)] bg-[var(--grouptile-visual-bg)]')}>
                {item.visual}
              </span>
            )}
            <span className="flex-1 min-w-0">
              <span className="block font-[family-name:var(--font-heading)] font-bold text-[length:var(--grouptile-font-size)] text-[var(--grouptile-title-text)]">{item.title}</span>
              {showText && item.subtitle && (
                <span className="block font-[family-name:var(--font-body)] text-[length:var(--grouptile-font-size)] text-[var(--grouptile-subtitle-text)]">{item.subtitle}</span>
              )}
            </span>
            <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden className="shrink-0 text-[var(--grouptile-chevron-color)]" />
          </button>
        </li>
      ))}
    </ul>
  );
});

export default LibappGroupTile;
