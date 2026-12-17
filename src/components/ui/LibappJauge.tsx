import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappJaugeProps {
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
export const LibappJauge = React.forwardRef<HTMLDivElement, LibappJaugeProps>(({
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
  // Animation d'arrivée : l'arc part de 0 et se remplit jusqu'à la valeur après le premier rendu.
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const drawn = entered ? progress : 0;
  return (
    <div ref={ref} className={`relative mx-auto aspect-[340/206] w-full max-w-[var(--jauge-width)] ${className}`}>
      <svg viewBox="0 0 340 206" className="absolute inset-0 h-full w-full overflow-visible" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-valuetext={`${progress} %`}>
        <path d={ARC} fill="none" stroke="var(--jauge-track)" strokeWidth="var(--jauge-stroke)" strokeLinecap="round" />
        {progress > 0 && (
          <path
            data-part="jauge-fill"
            d={ARC}
            fill="none"
            stroke="var(--jauge-fill)"
            strokeWidth="var(--jauge-stroke)"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${drawn} 100`}
            style={{ opacity: entered ? 1 : 0, transition: 'stroke-dasharray var(--jauge-enter-duration) var(--jauge-easing), opacity var(--jauge-fade-duration) linear' }}
            className="motion-reduce:transition-none!"
          />
        )}
      </svg>
      <div
        className={`absolute inset-x-6 top-[40%] flex flex-col items-center text-center text-[var(--color-text-primary)] transition-[opacity,translate] duration-[var(--jauge-enter-duration)] ease-[var(--jauge-easing)] motion-reduce:transition-none ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      >
        <p className="m-0 font-[family-name:var(--font-heading)] text-[length:var(--jauge-title-size)] font-bold leading-[32px]">{title}</p>
        <div className="mt-3 flex items-center justify-center gap-4">
          <p className="m-0 whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--jauge-amount-size)] font-bold leading-[40px]">
            {hidden && <span className="sr-only">Solde masqué</span>}
            {/* Montant et étoiles superposés : fondu croisé au clic sur l'œil. */}
            <span aria-hidden={hidden} className="relative inline-grid items-center justify-items-center align-middle">
              <span
                data-part="amount"
                className={`col-start-1 row-start-1 transition-[opacity,filter] duration-[var(--jauge-toggle-duration)] ease-[var(--jauge-easing)] motion-reduce:transition-none ${hidden ? 'absolute opacity-0 blur-[4px]' : 'opacity-100 blur-0'}`}
              >
                {amount}
              </span>
              <span
                aria-hidden="true"
                data-part="mask"
                className={`col-start-1 row-start-1 inline-flex items-center gap-[0.25em] transition-[opacity,filter] duration-[var(--jauge-toggle-duration)] ease-[var(--jauge-easing)] motion-reduce:transition-none ${hidden ? 'opacity-100 blur-0' : 'absolute opacity-0 blur-[4px]'}`}
              >
                <span data-part="mask-stars" className="inline-block translate-y-[var(--jauge-mask-offset)]">****</span>
                <span>€</span>
              </span>
            </span>
          </p>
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
         <p className="m-0 mt-3 font-[family-name:var(--font-body)] text-[14px] leading-[22px] text-[var(--color-text-secondary)]">{text}</p>
      </div>
    </div>
  );
});
LibappJauge.displayName = 'LibappJauge';
