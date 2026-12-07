import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { LibappButton } from './LibappButton';

export interface LibappReviveCategoryProps {
  title: string;
  description: string;
  ctaLabel?: string;
  watermarkIcon?: React.ReactNode;
  onAction?: () => void;
  className?: string;
}

export const LibappReviveCategory: React.FC<LibappReviveCategoryProps> = ({
  title,
  description,
  ctaLabel = 'Accéder',
  watermarkIcon,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`relative w-full max-w-[335px] min-h-[112px] rounded-[12px] bg-[var(--revivecategory-bg)] p-4 flex items-end justify-between gap-3 overflow-hidden ${className}`}
    >
      {/* Filigrane décoratif à droite */}
      <div
        aria-hidden="true"
        className="absolute -right-2 -top-2 opacity-10 pointer-events-none text-[var(--color-icon-secondary)]"
      >
        {watermarkIcon ?? <ShieldCheck className="w-24 h-24 stroke-[1.2]" />}
      </div>

      {/* Textes */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col gap-1.5 self-start">
        <h3
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[16px] font-bold text-[var(--revivecategory-title-text)] m-0 leading-snug"
        >
          {title}
        </h3>
        <p
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[14px] text-[var(--revivecategory-body-text)] m-0 leading-snug line-clamp-2"
        >
          {description}
        </p>
      </div>

      {/* Libapp_Button (120px x 34px) */}
      <div className="relative z-10 shrink-0">
        <LibappButton variant="primary" size="sm" onClick={onAction}>
          {ctaLabel}
        </LibappButton>
      </div>
    </div>
  );
};
