import React from 'react';

export interface LibappCarousseldotProps {
  totalItems: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel?: string;
  getDotAriaLabel?: (index: number, total: number) => string;
  className?: string;
}

export const LibappCarousseldot: React.FC<LibappCarousseldotProps> = ({
  totalItems,
  activeIndex,
  onSelect,
  ariaLabel = 'Pagination du carrousel',
  getDotAriaLabel = (index, total) =>
    `Aller à l'élément ${index + 1} sur ${total}`,
  className = '',
}) => {
  if (totalItems <= 1) return null;

  return (
    <ul
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-[var(--carouseldot-gap)] h-[var(--carouseldot-touch-size)] m-0 p-0 list-none ${className}`}
    >
      {Array.from({ length: totalItems }).map((_, index) => {
        const isActive = index === activeIndex;

        return (
          <li key={index} className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={isActive ? 'true' : undefined}
              aria-label={getDotAriaLabel(index, totalItems)}
              className="group flex items-center justify-center w-[var(--carouseldot-touch-size)] h-[var(--carouseldot-touch-size)] p-0 bg-transparent border-0 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--carouseldot-focus-ring)]"
            >
              {/* Différenciation visuelle par taille + forme + couleur (WCAG) :
                  actif = disque rouge plein cerclé de rouge, inactif = anneau gris. */}
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="flex items-center justify-center rounded-full border border-[var(--carouseldot-bg-active)] w-[var(--carouseldot-visual-size-active)] h-[var(--carouseldot-visual-size-active)] transition-all duration-200"
                >
                  <span className="block rounded-full bg-[var(--carouseldot-bg-active)] w-[var(--carouseldot-active-fill)] h-[var(--carouseldot-active-fill)]" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="block rounded-full border-[length:var(--carouseldot-ring-width)] border-[var(--carouseldot-border-inactive)] w-[var(--carouseldot-visual-size-default)] h-[var(--carouseldot-visual-size-default)] transition-all duration-200 group-hover:opacity-80"
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
};
