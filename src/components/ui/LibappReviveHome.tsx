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
  const dismiss = onDismiss && (
    <LibappButtonIcon
      variantStyle="Tertiary"
      icon={<X className="h-4 w-4" strokeWidth={2} />}
      aria-label={dismissLabel}
      onClick={(event) => {
        event.stopPropagation();
        onDismiss();
      }}
      className="bg-[var(--color-bg-surface)]"
    />
  );

  const texts = (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      {tagLabel && (
        <div className="mb-1">
          <Tag label={tagLabel} type="Filled" color="Red" />
        </div>
      )}
      <p
        style={{ fontFamily: 'var(--font-body, "Source Sans 3", sans-serif)' }}
        className="text-[14px] text-[var(--color-text-secondary)] m-0 leading-snug"
      >
        {description}
      </p>
      <h3
        style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
        className="text-[14px] font-bold text-[var(--color-text-primary)] m-0 leading-snug line-clamp-2"
      >
        {title}
      </h3>
    </div>
  );

  const dateRow = showDate && date && (
    <span
      style={{ fontFamily: 'var(--font-body, "Source Sans 3", sans-serif)' }}
      className="block text-right text-[12px] text-[var(--color-text-tertiary)]"
    >
      {date}
    </span>
  );

  if (visual) {
    return (
      <article
        onClick={onClick}
        className={`relative w-[304px] min-h-[164px] rounded-[12px] bg-[var(--color-bg-surface)] shadow-[var(--shadow-elevated)] overflow-hidden flex flex-row ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <div className="w-[88px] shrink-0 overflow-hidden rounded-r-[40px] bg-[var(--color-bg-brand-light)]">{visual}</div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3.5">
          {texts}
          <div className="mt-auto">{dateRow}</div>
        </div>
        {dismiss && <div className="absolute top-2 right-2">{dismiss}</div>}
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      className={`w-[304px] rounded-[12px] bg-[var(--color-bg-surface)] shadow-[var(--shadow-elevated)] overflow-hidden flex flex-col px-3.5 pb-3 ${dismiss ? 'pt-1' : 'pt-3'} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {dismiss && <div className="flex justify-end -mr-2">{dismiss}</div>}
      <div className="flex items-center gap-3">
        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center text-[var(--color-text-primary)]" aria-hidden="true">
          <Scan className="h-8 w-8" strokeWidth={1.5} />
          <span className="absolute h-2 w-2 bg-[var(--color-bg-brand-default)]" />
        </div>
        {texts}
      </div>
      {dateRow && <div className="mt-2">{dateRow}</div>}
    </article>
  );
};
