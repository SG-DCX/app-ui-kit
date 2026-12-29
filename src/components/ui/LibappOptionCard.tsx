import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButtonLink } from './LibappButtonLink';

export type OptionCardStatus = 'Non souscrit' | 'Actif';

export interface LibappOptionCardProps {
  /** Deux lignes au maximum. */
  title: string;
  status: OptionCardStatus;
  /** Photo de l'option, 128 × 112 px affichés, sans texte dans l'image. */
  imageSrc?: string | undefined;
  showInfo?: boolean;
  onInfoClick?: () => void;
  onAction?: () => void;
  className?: string;
}

export const LibappOptionCard: React.FC<LibappOptionCardProps> = ({
  title,
  status,
  imageSrc,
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
      {/* Photo décorative : elle suit la hauteur de la carte. */}
      <div className="relative w-[var(--optioncard-visual-width)] shrink-0 bg-[var(--color-bg-muted)]">
        {imageSrc && <img src={imageSrc} alt="" className="absolute inset-0 size-full object-cover" />}
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0 px-[var(--optioncard-padding-x)] py-[var(--optioncard-padding-y)] flex flex-col justify-between gap-[var(--optioncard-text-gap)]">
        <div className="flex items-start justify-between gap-[var(--spacing-8)]">
          <div className="flex items-center gap-[var(--optioncard-title-gap)] min-w-0">
            <h4
              style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
              className="m-0 line-clamp-2 text-[length:var(--font-size-14)] leading-[var(--line-height-20)] font-semibold text-[var(--color-text-primary)]"
            >
              {title}
            </h4>
            {showInfo && (
              <button
                type="button"
                onClick={onInfoClick}
                aria-label={`Plus d'informations sur ${title}`}
                className="libapp-focus-icon flex size-[var(--size-control-24)] shrink-0 items-center justify-center p-0 bg-transparent border-0 text-[var(--color-icon-status-info)] cursor-pointer"
              >
                <AppIcon name="info" className="size-[var(--size-icon-16)]" />
              </button>
            )}
          </div>
        </div>

        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className={`text-[length:var(--font-size-14)] leading-[var(--line-height-20)] font-[number:var(--font-weight-regular)] ${
            isActive
              ? 'text-[var(--color-text-status-success)] font-semibold'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          {status}
        </span>

        <div className="flex justify-end">
          {!isActive ? (
            <LibappButtonLink
              label="Découvrir"
              aria-label={`Découvrir ${title}`}
              statusIcon="Right"
              iconType="arrow"
              icon={<AppIcon name="chevron-right" variant="compact" size={16} />}
              onClick={onAction}
            />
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
