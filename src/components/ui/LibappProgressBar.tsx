import React from 'react';

export interface LibappProgressBarProps {
  /** Pourcentage d'avancement entre 0 et 100 */
  value: number;
  /** Libellé descriptif affiché sous la barre (slot Titre) */
  label?: string;
  /** Affiche ou masque le pourcentage au-dessus de la barre */
  showPercentage?: boolean;
  className?: string;
}

export const LibappProgressBar: React.FC<LibappProgressBarProps> = ({
  value,
  label = 'Label',
  showPercentage = true,
  className = '',
}) => {
  const clampedValue = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={`w-[var(--progressbar-width)] min-h-[var(--progressbar-height)] flex flex-col items-center justify-between select-none ${className}`}
    >
      {/* 1. % (TEXT) - Heading/H3 Montserrat Bold 14px */}
      {showPercentage ? (
        <span
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[14px] font-bold leading-none text-[var(--progressbar-percentage-text)]"
        >
          {clampedValue} %
        </span>
      ) : (
        <span className="h-[14px]" />
      )}

      {/* 2. progressbar (INSTANCE) - 288px x 4px */}
      <div className="w-[var(--progressbar-width)] h-[var(--progressbar-bar-height)] rounded-full bg-[var(--progressbar-track-bg)] overflow-hidden">
        <div
          style={{ width: `${clampedValue}%` }}
          className="h-full bg-[var(--progressbar-fill-bg)] rounded-full transition-all duration-300 ease-out"
        />
      </div>

      {/* 3. Titre (TEXT) - Caption/Regular Source Sans Pro Regular 14px */}
      <span
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className="text-[14px] font-normal leading-none text-[var(--progressbar-label-text)] truncate max-w-full"
      >
        {label}
      </span>
    </div>
  );
};
