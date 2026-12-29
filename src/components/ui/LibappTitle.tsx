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
        isH1 ? 'min-h-[28px]' : 'min-h-[24px]'
      } ${className}`}
    >
      {isH1 ? (
        <h1
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[20px] font-bold text-[var(--title-text-default)] m-0 leading-tight"
        >
          {title}
        </h1>
      ) : (
        <h2
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[16px] font-bold text-[var(--title-text-default)] m-0 leading-tight"
        >
          {title}
        </h2>
      )}

      {!isH1 && onDotsClick && (
        <button
          type="button"
          onClick={onDotsClick}
          aria-label={`Options pour ${title}`}
          className="libapp-focus-icon size-[var(--title-action-size)] p-0 bg-transparent border-0 flex items-center justify-center text-[var(--color-icon-primary)] cursor-pointer rounded hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="more-vertical" className="size-[var(--title-icon-size)]" />
        </button>
      )}
    </div>
  );
};
