import React from 'react';

export interface LibappCarousseldotProps {
  /** De 2 à 10. Au-delà, afficher « 1 sur 12 » avec des flèches. */
  totalItems: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel?: string;
  getDotAriaLabel?: (index: number, total: number) => string;
  className?: string;
}

export const CAROUSSELDOT_MAX_ITEMS = 10;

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
  if (totalItems > CAROUSSELDOT_MAX_ITEMS)
    console.warn(`[LibappCarousseldot] ${totalItems} éléments pour ${CAROUSSELDOT_MAX_ITEMS} au maximum : afficher « 1 sur ${totalItems} » avec des flèches.`);

  return (
    <ul
      aria-label={ariaLabel}
      className={`inline-flex max-w-full items-center justify-center gap-[var(--carouseldot-gap)] h-[var(--carouseldot-touch-size)] m-0 p-0 list-none ${className}`}
    >
      {Array.from({ length: totalItems }).map((_, index) => {
        const isActive = index === activeIndex;

        return (
          <li key={index} className="flex w-[var(--carouseldot-touch-size)] min-w-[var(--carouseldot-touch-size-min)] shrink items-center justify-center">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={isActive ? 'true' : undefined}
              aria-label={getDotAriaLabel(index, totalItems)}
              className="libapp-focus group flex items-center justify-center w-full h-[var(--carouseldot-touch-size)] p-0 bg-transparent border-0 rounded-[var(--radius-pill)] cursor-pointer "
            >
              {/* Différenciation visuelle par taille + forme + couleur (WCAG) :
                  actif = disque rouge plein cerclé de rouge, inactif = anneau gris. */}
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="flex items-center justify-center rounded-[var(--radius-pill)] border-[length:var(--border-width-1)] border-[var(--carouseldot-bg-active)] w-[var(--carouseldot-visual-size-active)] h-[var(--carouseldot-visual-size-active)] transition-all duration-[var(--motion-duration-standard)]"
                >
                  <span className="block rounded-[var(--radius-pill)] bg-[var(--carouseldot-bg-active)] w-[var(--carouseldot-active-fill)] h-[var(--carouseldot-active-fill)]" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="block rounded-[var(--radius-pill)] border-[length:var(--carouseldot-ring-width)] border-[var(--carouseldot-border-inactive)] w-[var(--carouseldot-visual-size-default)] h-[var(--carouseldot-visual-size-default)] transition-all duration-[var(--motion-duration-standard)] group-hover:opacity-[var(--opacity-hover)]"
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
};
