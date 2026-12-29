import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButton } from './LibappButton';
import { Tag } from './Tag';

export type TooltipPosition = 'Top' | 'Bottom' | 'Left' | 'Right';

export interface TooltipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Titre, 2 lignes maximum. */
  title: string;
  /** Texte d'accompagnement, 2 lignes maximum. */
  description?: string | undefined;
  /** Étape en cours, affichée dans le compteur (Tag neutral) en bas à gauche. */
  step?: number;
  /** Nombre total d'étapes ; sans valeur, le compteur est masqué. */
  totalSteps?: number;
  /** Libellé du bouton primaire 120 × 36. Par défaut « Suivant », puis « Terminer » à la dernière étape. */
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

/** Tooltips (App tour) : titre + croix, texte d'accompagnement, puis compteur et bouton « Suivant », ou « Terminer » à la dernière étape. */
export const Tooltips = React.forwardRef<HTMLDivElement, TooltipsProps>(
  ({ title, description, step = 1, totalSteps, ctaLabel, position = 'Bottom', arrowOffset = 50, onNext, onClose, className = '', ...rest }, ref) => {
    const titleId = React.useId();
    const descriptionId = React.useId();
    const offset = Number.isFinite(arrowOffset) ? Math.min(100, Math.max(0, arrowOffset)) : 50;
    const arrowLocation = `clamp(calc(var(--tooltip-radius) + var(--tooltip-arrow-size)), ${offset}%, calc(100% - var(--tooltip-radius) - var(--tooltip-arrow-size)))`;
    // `drop-shadow` et non `box-shadow` : l'ombre suit la bulle et sa pointe.
    return (
      <div
        ref={ref}
        role="dialog"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        {...rest}
        className={`relative flex w-[var(--tooltip-width)] flex-col rounded-[var(--tooltip-radius)] bg-[var(--tooltip-bg-default)] p-[var(--tooltip-padding)] [filter:drop-shadow(var(--tooltip-shadow))] ${className}`}
      >
        <span data-part="tooltip-arrow" aria-hidden="true" style={position === 'Top' || position === 'Bottom' ? { left: arrowLocation } : { top: arrowLocation }} className={`absolute h-0 w-0 ${arrowPositionClasses[position]}`} />

        <div data-part="header" className="flex items-start justify-between gap-[var(--tooltip-header-gap)]">
          <h4
            id={titleId}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="m-0 line-clamp-2 min-w-0 text-[length:var(--tooltip-title-font-size)] font-semibold leading-[var(--tooltip-title-line-height)] text-[var(--tooltip-title-text)]"
          >
            {title}
          </h4>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aide"
              className="libapp-focus-icon -mr-[var(--spacing-4)] flex h-[var(--tooltip-close-size)] w-[var(--tooltip-close-size)] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-4)] border-0 bg-transparent p-0 text-[var(--color-icon-primary)] "
            >
              <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--tooltip-close-icon-size)]" />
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
            <Tag variant="neutral" role="img" aria-label={`Étape ${step} sur ${totalSteps}`} label={`${step}/${totalSteps}`} />
          ) : (
            <span />
          )}
          <LibappButton variant="primary" size="sm" onClick={onNext}>
            {ctaLabel ?? (totalSteps && step >= totalSteps ? 'Terminer' : 'Suivant')}
          </LibappButton>
        </div>
      </div>
    );
  },
);
Tooltips.displayName = 'Tooltips';
