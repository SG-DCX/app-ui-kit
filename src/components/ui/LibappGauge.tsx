import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappGaugeProps {
  /** Part du seuil max. utilisée, de 0 à 100. */
  value: number;
  /** Montant affiché, déjà formaté (ex. « 2 345,56 € »). */
  amount: string;
  /** Titre au centre de l'arc. */
  title?: string;
  /** Phrase sous le montant ; calculée à partir de `value` si absente. */
  caption?: string | undefined;
  /** Nom accessible de l'arc. */
  label?: string;
  /** Solde masqué : le montant devient « **** € ». */
  hidden?: boolean;
  onToggleHidden?: () => void;
  className?: string;
}

// Arc de 210° ouvert vers le bas : extrémités 15° sous l'horizontale du centre.
const ARC = 'M 25.1 196.8 A 150 150 0 1 1 314.9 196.8';

/** Jauge « Bienvenue » de l'écran avant connexion (seul usage du kit). */
export const LibappGauge = React.forwardRef<HTMLDivElement, LibappGaugeProps>(({
  value,
  amount,
  title = 'Bienvenue',
  caption,
  label = 'Seuil du compte',
  hidden = false,
  onToggleHidden,
  className = '',
}, ref) => {
  const progress = Math.round(Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0)));
  const text = caption ?? `Soit ${progress}% du seuil max. configuré`;
  return (
    <div ref={ref} className={`relative mx-auto aspect-[340/206] w-full max-w-[var(--gauge-width)] ${className}`}>
      <svg viewBox="0 0 340 206" className="absolute inset-0 h-full w-full overflow-visible" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-valuetext={`${progress} %`}>
        <path d={ARC} fill="none" stroke="var(--gauge-track)" strokeWidth="var(--gauge-stroke)" strokeLinecap="round" />
        {progress > 0 && <path d={ARC} fill="none" stroke="var(--gauge-fill)" strokeWidth="var(--gauge-stroke)" strokeLinecap="round" pathLength={100} strokeDasharray={`${progress} 100`} />}
      </svg>
      <div className="absolute inset-x-6 top-[34%] flex flex-col items-center text-center text-[var(--color-text-primary)]">
        <p className="m-0 font-[family-name:var(--font-heading)] text-[length:var(--gauge-title-size)] font-bold leading-[32px]">{title}</p>
        <div className="mt-2 flex items-center gap-4">
          <p className="m-0 whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--gauge-amount-size)] font-bold leading-[40px]">{hidden ? '**** €' : amount}</p>
          {onToggleHidden && (
            <button
              type="button"
              onClick={onToggleHidden}
              aria-label={hidden ? 'Afficher le solde' : 'Masquer le solde'}
              aria-pressed={hidden}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-icon-secondary)] focus-visible:outline-2 focus-visible:outline-[var(--color-text-primary)]"
            >
              <AppIcon name={hidden ? 'eye' : 'eye-off'} size={24} />
            </button>
          )}
        </div>
        <p className="m-0 mt-2 font-[family-name:var(--font-body)] text-[14px] leading-[22px] text-[var(--color-text-secondary)]">{text}</p>
      </div>
    </div>
  );
});
LibappGauge.displayName = 'LibappGauge';
