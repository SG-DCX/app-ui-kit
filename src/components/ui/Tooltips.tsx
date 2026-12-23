import React from 'react';
import { X } from 'lucide-react';
import { LibappButton } from './LibappButton';

export type TooltipPosition = 'Top' | 'Bottom' | 'Left' | 'Right';

export interface TooltipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Titre, 2 lignes maximum. */
  title: string;
  /** Texte d'accompagnement, 2 lignes maximum. */
  description?: string | undefined;
  /** Étape en cours, affichée en gras dans le compteur en bas à gauche. */
  step?: number;
  /** Nombre total d'étapes ; sans valeur, le compteur est masqué. */
  totalSteps?: number;
  /** Libellé du bouton primaire 120 × 36. */
  ctaLabel?: string;
  /** Côté où pointe la flèche. */
  position?: TooltipPosition;
  /** Position en pourcentage le long du bord (0–100), centrée par défaut. Protège les coins. */
  arrowOffset?: number;
  onNext?: () => void;
  onClose?: () => void;
}

const arrowPositionClasses: Record<TooltipPosition, string> = {
  Top: 'top-[calc(-1*var(--tooltip-arrow-size))] -translate-x-1/2 border-b-[var(--tooltip-bg-default)] border-b-[length:var(--tooltip-arrow-size)] border-x-transparent border-x-[length:var(--tooltip-arrow-size)] border-t-0',
  Bottom: 'bottom-[calc(-1*var(--tooltip-arrow-size))] -translate-x-1/2 border-t-[var(--tooltip-bg-default)] border-t-[length:var(--tooltip-arrow-size)] border-x-transparent border-x-[length:var(--tooltip-arrow-size)] border-b-0',
  Left: 'left-[calc(-1*var(--tooltip-arrow-size))] -translate-y-1/2 border-r-[var(--tooltip-bg-default)] border-r-[length:var(--tooltip-arrow-size)] border-y-transparent border-y-[length:var(--tooltip-arrow-size)] border-l-0',
  Right: 'right-[calc(-1*var(--tooltip-arrow-size))] -translate-y-1/2 border-l-[var(--tooltip-bg-default)] border-l-[length:var(--tooltip-arrow-size)] border-y-transparent border-y-[length:var(--tooltip-arrow-size)] border-r-0',
};

/** Tooltips (App tour) : titre + croix, texte d'accompagnement, puis compteur et bouton « Suivant ». */
export const Tooltips = React.forwardRef<HTMLDivElement, TooltipsProps>(
  ({ title, description, step = 1, totalSteps, ctaLabel = 'Suivant', position = 'Bottom', arrowOffset = 50, onNext, onClose, className = '', ...rest }, ref) => {
    const titleId = React.useId();
    const descriptionId = React.useId();
    const offset = Number.isFinite(arrowOffset) ? Math.min(100, Math.max(0, arrowOffset)) : 50;
    const arrowLocation = `clamp(calc(var(--tooltip-radius) + var(--tooltip-arrow-size)), ${offset}%, calc(100% - var(--tooltip-radius) - var(--tooltip-arrow-size)))`;
    return (
      <div
        ref={ref}
        role="dialog"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        {...rest}
        className={`relative flex w-[var(--tooltip-width)] flex-col rounded-[var(--tooltip-radius)] bg-[var(--tooltip-bg-default)] p-[var(--tooltip-padding)] shadow-[var(--tooltip-shadow)] ${className}`}
      >
        <span data-part="tooltip-arrow" aria-hidden="true" style={position === 'Top' || position === 'Bottom' ? { left: arrowLocation } : { top: arrowLocation }} className={`absolute h-0 w-0 ${arrowPositionClasses[position]}`} />

        <div data-part="header" className="flex items-start justify-between gap-[var(--tooltip-header-gap)]">
          <h4
            id={titleId}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="m-0 line-clamp-2 min-w-0 text-[length:var(--tooltip-title-font-size)] font-bold leading-[var(--tooltip-title-line-height)] text-[var(--tooltip-title-text)]"
          >
            {title}
          </h4>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aide"
              className="flex h-[var(--tooltip-close-size)] w-[var(--tooltip-close-size)] shrink-0 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-[var(--color-icon-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]"
            >
              <X className="h-full w-full" strokeWidth={1.8} aria-hidden="true" />
            </button>
          )}
        </div>

        {description && <p
          id={descriptionId}
          style={{ fontFamily: 'var(--font-body)' }}
          className="m-0 mt-[var(--tooltip-text-gap)] line-clamp-2 text-[length:var(--tooltip-body-font-size)] leading-[var(--tooltip-body-line-height)] text-[var(--tooltip-body-text)]"
        >
          {description}
        </p>}

        <div data-part="footer" className="mt-[var(--tooltip-footer-gap)] flex items-center justify-between">
          {totalSteps ? (
            <span
              aria-label={`Étape ${step} sur ${totalSteps}`}
              style={{ fontFamily: 'var(--font-body)' }}
              className="inline-flex items-center whitespace-nowrap rounded-[var(--tag-radius)] bg-[var(--tag-neutral-bg)] px-[var(--tag-padding-x)] py-[var(--tag-padding-y)] text-[length:var(--tag-font-size)] leading-[var(--tag-line-height)] font-normal text-[var(--tag-neutral-text)]"
            >
              <span aria-hidden="true">
                <strong data-part="current-step" className="font-bold">{step}</strong>/{totalSteps}
              </span>
            </span>
          ) : (
            <span />
          )}
          <LibappButton variant="primary" size="sm" onClick={onNext}>
            {ctaLabel}
          </LibappButton>
        </div>
      </div>
    );
  },
);
Tooltips.displayName = 'Tooltips';
