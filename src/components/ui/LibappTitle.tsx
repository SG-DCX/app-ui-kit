import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export type TitleSize = 'H1' | 'H2';

export interface LibappTitleProps {
  title: string;
  size?: TitleSize;
  onDotsClick?: () => void;
  className?: string;
}

export const LibappTitle: React.FC<LibappTitleProps> = ({
  title,
  size = 'H1',
  onDotsClick,
  className = '',
}) => {
  const isH1 = size === 'H1';

  return (
    <div
      className={`flex items-center justify-between gap-[var(--title-gap)] ${
        isH1 ? 'min-h-[var(--line-height-28)]' : 'min-h-[var(--line-height-24)]'
      } ${className}`}
    >
      {isH1 ? (
        <h1
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[length:var(--font-size-20)] font-bold text-[var(--title-text-default)] m-0 leading-[var(--line-height-28)]"
        >
          {title}
        </h1>
      ) : (
        <h2
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[length:var(--font-size-16)] font-bold text-[var(--title-text-default)] m-0 leading-[var(--line-height-24)]"
        >
          {title}
        </h2>
      )}

      {!isH1 && onDotsClick && (
        <button
          type="button"
          onClick={onDotsClick}
          aria-label={`Options pour ${title}`}
          className="libapp-focus-icon size-[var(--title-action-size)] p-0 bg-transparent border-0 flex items-center justify-center text-[var(--color-icon-primary)] cursor-pointer rounded-[var(--radius-4)] hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="more-vertical" className="size-[var(--title-icon-size)]" />
        </button>
      )}
    </div>
  );
};
