import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButton } from './LibappButton';

export interface LibappAppTourProps {
  open: boolean;
  title: string;
  description: string;
  illustration?: React.ReactNode;
  primaryLabel: string;
  secondaryLabel?: string;
  onPrimaryClick: () => void;
  onSecondaryClick?: () => void;
  onClose: () => void;
  className?: string;
}

export const LibappAppTour: React.FC<LibappAppTourProps> = ({
  open,
  title,
  description,
  illustration,
  primaryLabel,
  secondaryLabel,
  onPrimaryClick,
  onSecondaryClick,
  onClose,
  className = '',
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apptour-title"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--apptour-overlay-bg)] text-[var(--color-text-inverse)]"
    >
      {/* StatusBar simulée */}
      <div className="flex items-center justify-between px-[var(--layout-margin)] pt-[var(--spacing-8)] text-[length:var(--font-size-12)] font-semibold">
        <span>09:41</span>
        <span>5G • 100%</span>
      </div>

      {/* Carte centrale */}
      <div className="px-[var(--layout-margin)] my-auto flex justify-center">
        <div
          className={`relative w-full max-w-[var(--apptour-width)] bg-[var(--apptour-card-bg)] rounded-[var(--apptour-radius)] p-[var(--apptour-padding)] flex flex-col items-center text-center gap-[var(--apptour-gap)] shadow-2xl ${className}`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la visite guidée"
            className="libapp-focus-icon absolute top-[var(--apptour-close-offset)] right-[var(--apptour-close-offset)] size-[var(--apptour-close-size)] flex items-center justify-center rounded-[var(--radius-pill)] bg-transparent border-0 text-[var(--color-icon-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
          >
            <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--apptour-close-icon-size)]" />
          </button>

          <div className="mt-[var(--spacing-8)] flex items-center justify-center text-[var(--color-icon-primary)]">
            {illustration ?? <ImageIcon className="size-[var(--apptour-illustration-size)] stroke-[1.5]" />}
          </div>

          <h2
            id="apptour-title"
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className="text-[length:var(--apptour-title-font-size)] font-bold text-[var(--apptour-title-text)] m-0"
          >
            {title}
          </h2>

          <p
            style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
            className="text-[length:var(--apptour-body-font-size)] leading-[var(--line-height-22)] text-[var(--apptour-body-text)] m-0"
          >
            {description}
          </p>

          <div className="flex flex-col items-center gap-[var(--apptour-actions-gap)] w-full pt-[var(--apptour-actions-padding-top)]">
            <LibappButton variant="primary" size="lg" onClick={onPrimaryClick}>
              {primaryLabel}
            </LibappButton>
            {secondaryLabel && (
              <LibappButton variant="secondary" size="lg" onClick={onSecondaryClick}>
                {secondaryLabel}
              </LibappButton>
            )}
          </div>
        </div>
      </div>

      {/* HomeIndicator */}
      <div className="flex justify-center pb-[var(--spacing-8)]">
        <span className="w-[var(--home-indicator-bar-width)] h-[var(--home-indicator-bar-height)] rounded-[var(--radius-pill)] bg-[var(--color-bg-surface)]" />
      </div>
    </div>
  );
};
