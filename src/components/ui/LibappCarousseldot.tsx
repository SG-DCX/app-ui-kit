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
      className={`inline-flex items-center justify-center gap-[4px] h-[33px] m-0 p-0 list-none ${className}`}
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
              className="group flex items-center justify-center w-[32px] h-[32px] p-0 bg-transparent border-0 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--carouseldot-focus-ring)]"
            >
              {/* Différenciation visuelle par taille + forme + couleur (WCAG) */}
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-[14px] h-[8px] bg-[var(--carouseldot-bg-active)]'
                    : 'w-[8px] h-[8px] bg-[var(--carouseldot-bg-inactive)] group-hover:opacity-80'
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
};
