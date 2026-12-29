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
      className={`w-full max-w-[var(--progressbar-width)] min-h-[var(--progressbar-height)] flex flex-col items-center justify-between gap-[var(--progressbar-gap)] select-none ${className}`}
    >
      {/* 1. % (TEXT) - Heading/H3 Montserrat Bold 14px */}
      {showPercentage ? (
        <span
          style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          className="text-[length:var(--font-size-14)] font-bold leading-[var(--line-height-20)] text-[var(--progressbar-percentage-text)]"
        >
          {clampedValue} %
        </span>
      ) : (
        <span className="h-[var(--line-height-20)]" />
      )}

      {/* 2. progressbar (INSTANCE) - 288px x 4px */}
      <div className="w-full shrink-0 h-[var(--progressbar-bar-height)] rounded-[var(--radius-pill)] bg-[var(--progressbar-track-bg)] overflow-hidden">
        <div
          style={{ width: `${clampedValue}%` }}
          className="h-full bg-[var(--progressbar-fill-bg)] rounded-[var(--radius-pill)] transition-all duration-[var(--motion-duration-standard)] ease-[var(--motion-easing-standard)]"
        />
      </div>

      {/* 3. Titre (TEXT) - Caption/Regular Source Sans Pro Regular 14px */}
      <span
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className="text-[length:var(--font-size-14)] font-[number:var(--font-weight-regular)] leading-[var(--line-height-20)] text-center text-[var(--progressbar-label-text)] max-w-full break-words"
      >
        {label}
      </span>
    </div>
  );
};
