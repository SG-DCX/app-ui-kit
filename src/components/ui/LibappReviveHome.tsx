import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { LibappButtonIcon } from './LibappButtonIcon';
import { Tag } from './Tag';

export interface LibappReviveHomeProps {
  title: string;
  description: string;
  date?: string;
  showDate?: boolean;
  tagLabel?: string;
  visual?: React.ReactNode;
  onClick?: () => void;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
}

export const LibappReviveHome: React.FC<LibappReviveHomeProps> = ({
  title,
  description,
  date,
  showDate = true,
  tagLabel,
  visual,
  onClick,
  onDismiss,
  dismissLabel = 'Fermer la notification',
  className = '',
}) => {
  return (
    <article
      onClick={onClick}
      className={`relative w-[304px] rounded-[12px] bg-[var(--color-bg-surface)] shadow-sm border border-[var(--color-border-disabled)] overflow-hidden flex ${
        visual ? 'min-h-[164px] flex-row' : 'flex-col'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {visual ? (
        <div className="w-[88px] shrink-0 overflow-hidden rounded-r-[40px] bg-[var(--color-bg-brand-light)]">
          {visual}
        </div>
      ) : (
        <div className="relative h-[96px] bg-[var(--color-bg-brand-light)] flex items-center justify-center p-3">
          {tagLabel && (
            <div className="absolute top-2.5 left-2.5">
              <Tag label={tagLabel} type="Filled" color="Red" />
            </div>
          )}
          <Sparkles className="w-8 h-8 text-[var(--color-icon-brand-default)]" />
        </div>
      )}

      <div className="p-3.5 flex min-w-0 flex-1 flex-col gap-1.5">
        {visual && tagLabel && (
          <div className="mb-1">
            <Tag label={tagLabel} type="Filled" color="Red" />
          </div>
        )}
        <h3
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className={`text-[14px] font-bold text-[var(--color-text-primary)] m-0 leading-snug ${onDismiss ? 'pr-6' : ''}`}
        >
          {title}
        </h3>

        <p
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[14px] text-[var(--color-text-secondary)] m-0 leading-snug line-clamp-2"
        >
          {description}
        </p>

        {showDate && date && (
          <span
            style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
            className={`text-[12px] text-[var(--color-text-tertiary)] ${visual ? 'mt-auto pt-2 text-right' : 'pt-1'}`}
          >
            {date}
          </span>
        )}
      </div>

      {onDismiss && (
        <LibappButtonIcon
          variantStyle="Tertiary"
          icon={<X className="h-4 w-4" strokeWidth={2} />}
          aria-label={dismissLabel}
          onClick={(event) => {
            event.stopPropagation();
            onDismiss();
          }}
          className="absolute top-2 right-2 z-10 bg-[var(--color-bg-surface)]"
        />
      )}
    </article>
  );
};
