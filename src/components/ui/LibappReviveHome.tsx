import React from 'react';
import { Scan, X } from 'lucide-react';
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
        visual ? 'min-h-[164px] flex-row' : 'min-h-[156px] flex-row items-start gap-3 p-3.5'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {visual ? (
        <div className="w-[88px] shrink-0 overflow-hidden rounded-r-[40px] bg-[var(--color-bg-brand-light)]">
          {visual}
        </div>
      ) : (
        <div className="relative mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-[var(--color-text-primary)]" aria-hidden="true">
          <Scan className="h-8 w-8" strokeWidth={1.5} />
          <span className="absolute h-2 w-2 bg-[var(--color-bg-brand-default)]" />
        </div>
      )}

      <div className={`flex min-w-0 flex-1 flex-col gap-1.5 ${visual ? 'p-3.5' : ''}`}>
        {tagLabel && (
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
            className="mt-auto pt-2 text-right text-[12px] text-[var(--color-text-tertiary)]"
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
