import React from 'react';
import { LibappProgressBar } from './LibappProgressBar';
import { LibappButton } from './LibappButton';

export type AmountTileType = 'details' | 'progress';

export interface LibappAmountTileProps {
  type?: AmountTileType;
  title: string;
  amount: string;
  subtitle: string;
  detailsIntro?: string;
  detailsList?: string[];
  progressValue?: number;
  progressLabel?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const LibappAmountTile: React.FC<LibappAmountTileProps> = ({
  type = 'details',
  title,
  amount,
  subtitle,
  detailsIntro = 'Dont :',
  detailsList = [],
  progressValue = 50,
  progressLabel = 'Utilisé',
  actionLabel = 'Augmenter',
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`w-full max-w-[var(--amounttile-width)] flex flex-col gap-[var(--amounttile-gap)] py-[var(--amounttile-padding-y)] border-b-[length:var(--amounttile-divider-width)] border-[var(--amounttile-divider-color)] ${className}`}
    >
      {/* Ligne 1 : Titre + Montant */}
      <div className="flex items-baseline justify-between gap-[var(--spacing-8)]">
        <h4
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] font-semibold text-[var(--amounttile-title-text)] m-0"
        >
          {title}
        </h4>
        <span
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] font-semibold text-[var(--amounttile-title-text)] whitespace-nowrap"
        >
          {amount}
        </span>
      </div>

      {/* Périodicité */}
      <p
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] text-[var(--amounttile-subtitle-text)] m-0 mt-[calc(var(--amounttile-text-gap)-var(--amounttile-gap))]"
      >
        {subtitle}
      </p>

      {/* Zone centrale conditionnelle */}
      {type === 'details' && detailsList.length > 0 && (
        <div
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] text-[var(--amounttile-detail-text)] flex flex-col gap-[var(--amounttile-text-gap)]"
        >
          <span>{detailsIntro}</span>
          <ul className="m-0 pl-[var(--spacing-16)] list-disc space-y-[var(--spacing-4)]">
            {detailsList.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {type === 'progress' && (
        <div className="flex justify-center py-[var(--spacing-4)]">
          <LibappProgressBar value={progressValue} label={progressLabel} />
        </div>
      )}

      {/* Bouton d'action centré */}
      {actionLabel && (
        <div className="flex justify-center pt-[var(--spacing-4)]">
          <LibappButton variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </LibappButton>
        </div>
      )}
    </div>
  );
};
