import React from 'react';
import { Sparkles } from 'lucide-react';
import { Tag } from './Tag';

export interface LibappReviveHomeProps {
  title: string;
  description: string;
  date?: string;
  showDate?: boolean;
  tagLabel?: string;
  visual?: React.ReactNode;
  onClick?: () => void;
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
  className = '',
}) => {
  return (
    <article
      onClick={onClick}
      className={`w-[304px] rounded-[12px] bg-[var(--color-bg-surface)] shadow-sm border border-[var(--color-border-disabled)] overflow-hidden flex flex-col ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Visual header */}
      <div className="relative h-[96px] bg-[var(--color-bg-brand-light)] flex items-center justify-center p-3">
        {tagLabel && (
          <div className="absolute top-2.5 left-2.5">
            <Tag label={tagLabel} type="Filled" color="Red" />
          </div>
        )}
        {visual ?? <Sparkles className="w-8 h-8 text-[var(--color-icon-brand-default)]" />}
      </div>

      {/* Corps */}
      <div className="p-3.5 flex flex-col gap-1.5">
        <h3
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[14px] font-bold text-[var(--color-text-primary)] m-0 leading-snug"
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
            className="text-[12px] text-[var(--color-text-tertiary)] pt-1"
          >
            {date}
          </span>
        )}
      </div>
    </article>
  );
};
