import React from 'react';
import { X } from 'lucide-react';
import { Tag } from './Tag';
import { LibappButton } from './LibappButton';

export type TooltipPosition = 'Top' | 'Bottom' | 'Left' | 'Right';

export interface TooltipsProps {
  title: string;
  description: string;
  stepTag?: string;
  ctaLabel?: string;
  position?: TooltipPosition;
  onNext?: () => void;
  onClose?: () => void;
  className?: string;
}

export const Tooltips: React.FC<TooltipsProps> = ({
  title,
  description,
  stepTag = '1/2',
  ctaLabel = 'Suivant',
  position = 'Bottom',
  onNext,
  onClose,
  className = '',
}) => {
  const arrowPositionClasses: Record<TooltipPosition, string> = {
    Top: '-top-2 left-1/2 -translate-x-1/2 border-b-[var(--tooltip-bg-default)] border-b-8 border-x-transparent border-x-8 border-t-0',
    Bottom:
      '-bottom-2 left-1/2 -translate-x-1/2 border-t-[var(--tooltip-bg-default)] border-t-8 border-x-transparent border-x-8 border-b-0',
    Left: '-left-2 top-1/2 -translate-y-1/2 border-r-[var(--tooltip-bg-default)] border-r-8 border-y-transparent border-y-8 border-l-0',
    Right:
      '-right-2 top-1/2 -translate-y-1/2 border-l-[var(--tooltip-bg-default)] border-l-8 border-y-transparent border-y-8 border-r-0',
  };

  return (
    <div
      role="dialog"
      aria-label={title}
      className={`relative w-[265px] min-h-[180px] rounded-[12px] bg-[var(--tooltip-bg-default)] shadow-xl p-4 flex flex-col justify-between gap-2.5 ${className}`}
    >
      {/* Arrow directionnelle */}
      <span
        aria-hidden="true"
        className={`absolute w-0 h-0 ${arrowPositionClasses[position]}`}
      />

      {/* En-tête : Tag progression + Croix fermeture */}
      <div className="flex items-center justify-between">
        {stepTag ? (
          <Tag label={stepTag} type="Filled" color="Default" className="h-[20px] px-2 text-[12px]" />
        ) : (
          <span />
        )}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'aide"
            className="w-[24px] h-[24px] p-0 bg-transparent border-0 flex items-center justify-center text-[var(--color-icon-primary)] cursor-pointer rounded hover:bg-[var(--color-bg-default)]"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Textes */}
      <div className="flex flex-col gap-1">
        <h4
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[14px] font-semibold text-[var(--tooltip-title-text)] m-0 leading-snug line-clamp-2"
        >
          {title}
        </h4>
        <p
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[14px] text-[var(--tooltip-body-text)] m-0 leading-snug line-clamp-2"
        >
          {description}
        </p>
      </div>

      {/* Bouton Suivant (120px x 36px) */}
      <div className="flex justify-end pt-1">
        <LibappButton
          variant="primary"
          size="sm"
          onClick={onNext}
          className="w-[120px] h-[36px] text-[16px]"
        >
          {ctaLabel}
        </LibappButton>
      </div>
    </div>
  );
};
