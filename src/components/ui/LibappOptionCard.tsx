import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export type OptionCardStatus = 'Non souscrit' | 'Actif';

export interface LibappOptionCardProps {
  title: string;
  status: OptionCardStatus;
  illustration?: React.ReactNode;
  showInfo?: boolean;
  onInfoClick?: () => void;
  onAction?: () => void;
  className?: string;
}

export const LibappOptionCard: React.FC<LibappOptionCardProps> = ({
  title,
  status,
  illustration,
  showInfo = false,
  onInfoClick,
  onAction,
  className = '',
}) => {
  const isActive = status === 'Actif';

  return (
    <div
      className={`w-full max-w-[var(--optioncard-width)] min-h-[var(--optioncard-height)] bg-[var(--color-bg-surface)] flex items-stretch overflow-hidden border-b-[length:var(--optioncard-divider-width)] border-[var(--color-border-disabled)] ${className}`}
    >
      {/* Image base (128px x 112px) */}
      <div className="w-[var(--optioncard-visual-width)] min-h-[var(--optioncard-height)] bg-[var(--color-bg-brand-light)] flex items-center justify-center shrink-0 text-[var(--color-icon-primary)]">
        {illustration ?? <AppIcon name="credit-card" className="size-[var(--size-icon-32)]" />}
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0 px-[var(--optioncard-padding-x)] py-[var(--optioncard-padding-y)] flex flex-col justify-between">
        <div className="flex items-start justify-between gap-[var(--spacing-8)]">
          <div className="flex items-center gap-[var(--optioncard-title-gap)] min-w-0">
            <h4
              style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
              className="text-[length:var(--font-size-14)] font-semibold text-[var(--color-text-primary)] m-0"
            >
              {title}
            </h4>
            {showInfo && (
              <button
                type="button"
                onClick={onInfoClick}
                aria-label={`Plus d'informations sur ${title}`}
                className="libapp-focus-icon p-0 bg-transparent border-0 text-[var(--color-icon-status-info)] cursor-pointer shrink-0"
              >
                <AppIcon name="info" className="size-[var(--size-icon-16)]" />
              </button>
            )}
          </div>
        </div>

        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className={`text-[length:var(--font-size-14)] font-[number:var(--font-weight-regular)] ${
            isActive
              ? 'text-[var(--color-text-status-success)] font-semibold'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          {status}
        </span>

        <div className="flex justify-end">
          {!isActive ? (
            <button
              type="button"
              onClick={onAction}
              className="libapp-focus-text rounded-[var(--radius-pill)] min-h-[var(--size-control-24)] p-0 bg-transparent border-0 text-[length:var(--font-size-16)] font-semibold text-[var(--color-text-brand-default)] cursor-pointer hover:underline"
            >
              Découvrir
            </button>
          ) : (
            <button
              type="button"
              onClick={onAction}
              aria-label={`Gérer ${title}`}
              className="libapp-focus-icon size-[var(--size-control-24)] p-0 bg-transparent border-0 flex items-center justify-center text-[var(--color-icon-primary)] cursor-pointer"
            >
              <AppIcon name="chevron-down" className="size-[var(--size-icon-24)] -rotate-90" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
