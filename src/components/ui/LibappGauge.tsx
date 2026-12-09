import type { ReactNode } from 'react';

export interface LibappGaugeProps {
  value: number;
  label: string;
  children?: ReactNode;
  className?: string;
}

/** Jauge de seuil de l'accueil, avec piste et progression aux bouts arrondis. */
export function LibappGauge({ value, label, children, className = '' }: LibappGaugeProps) {
  const progress = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  return (
    <div className={`relative mx-auto w-full max-w-[320px] aspect-[300/215] ${className}`}>
      <svg viewBox="0 0 300 215" className="absolute inset-0 h-full w-full overflow-visible" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <path d="M 12 188 A 140 140 0 1 1 288 188" fill="none" stroke="var(--progressbar-track-bg)" strokeWidth="14" strokeLinecap="round" />
        {progress > 0 && <path d="M 12 188 A 140 140 0 1 1 288 188" fill="none" stroke="var(--progressbar-fill-bg)" strokeWidth="14" strokeLinecap="round" pathLength="100" strokeDasharray={`${progress} 100`} />}
      </svg>
      <div className="absolute inset-x-5 bottom-7 flex flex-col items-center gap-2 text-center text-[var(--color-text-primary)]">{children}</div>
    </div>
  );
}