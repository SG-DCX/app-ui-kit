import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappGroupTileItem {
  title: string;
  subtitle?: string;
  visual?: React.ReactNode;
  onClick?: () => void;
}

export interface LibappGroupTileProps {
  /** 2 à 7 tuiles (Number Tile: 02 → 07). */
  items: LibappGroupTileItem[];
  /** Affiche le visuel 49×49 à gauche (Show visuel). */
  showVisual?: boolean;
  /** Affiche le texte descriptif (Show text). */
  showText?: boolean;
  className?: string;
  'aria-label'?: string;
}

/** Libapp_GroupTile : carte unique regroupant 2 à 7 tuiles navigables séparées par un filet. */
export const LibappGroupTile: React.FC<LibappGroupTileProps> = ({
  items,
  showVisual = true,
  showText = true,
  className = '',
  'aria-label': ariaLabel,
}) => {
  const list = items.slice(0, 7);
  return (
    <ul
      aria-label={ariaLabel}
      className={`w-full max-w-[var(--grouptile-width)] px-[var(--grouptile-padding)] rounded-[var(--grouptile-radius)] bg-[var(--grouptile-bg)] border border-[var(--grouptile-border-color)] ${className}`}
    >
      {list.map((item, i) => (
        <li key={`${item.title}-${i}`} className={i > 0 ? 'border-t border-[var(--grouptile-divider-color)]' : ''}>
          <button
            type="button"
            onClick={item.onClick}
            className="w-full min-h-[49px] py-[var(--grouptile-padding)] flex items-center gap-3 text-left rounded-[8px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--grouptile-focus-ring)]"
          >
            {showVisual && (
              <span className="w-[49px] h-[49px] shrink-0 rounded-[8px] bg-[var(--grouptile-visual-bg)] text-[var(--grouptile-visual-icon)] flex items-center justify-center [&>svg]:w-8 [&>svg]:h-8">
                {item.visual}
              </span>
            )}
            <span className="flex-1 min-w-0">
              <span className="block truncate font-[family-name:var(--font-heading)] font-bold text-[14px] text-[var(--grouptile-title-text)]">{item.title}</span>
              {showText && item.subtitle && (
                <span className="block font-[family-name:var(--font-body)] text-[14px] text-[var(--grouptile-subtitle-text)]">{item.subtitle}</span>
              )}
            </span>
            <AppIcon name="chevron-down" aria-hidden className="w-4 h-4 -rotate-90 shrink-0 text-[var(--grouptile-chevron-color)]" />
          </button>
        </li>
      ))}
    </ul>
  );
};

export default LibappGroupTile;
