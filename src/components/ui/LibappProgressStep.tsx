import React from 'react';

export interface LibappProgressStepProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nombre total d'étapes. */
  totalSteps: 3 | 4 | 5;
  /** Étape en cours (1 à totalSteps). */
  currentStep: number;
  /** Remplissage du segment de l'étape en cours, en %. */
  currentStepProgress?: number;
  /** Titre de l'étape en cours. */
  stepTitle?: string;
  /** Affiche la ligne pastille + titre + compteur. Sans elle, « Étape n sur total » reste lu par le lecteur d'écran. */
  showTitleStep?: boolean;
}

/** Barre d'étapes mobile : segments prune sur piste grise, pastille numérotée, titre et compteur « n/total » à droite. */
export const LibappProgressStep = React.forwardRef<HTMLDivElement, LibappProgressStepProps>(
  ({ totalSteps = 3, currentStep, currentStepProgress = 50, stepTitle = 'Étape 1', showTitleStep = true, className = '', ...rest }, ref) => (
    <div ref={ref} {...rest} className={`w-full max-w-[var(--layout-screen-width)] flex flex-col gap-[var(--progressstep-gap)] ${className}`}>
      <div className="flex items-center gap-[var(--progressstep-gap)] w-full" aria-hidden="true">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const n = idx + 1;
          const fill = n < currentStep ? 100 : n === currentStep ? Math.min(100, Math.max(0, currentStepProgress)) : 0;
          return (
            <div key={n} className="flex-1 h-[var(--progressstep-bar-height)] rounded-[var(--radius-pill)] bg-[var(--progressstep-track-default)] overflow-hidden">
              <div style={{ width: `${fill}%` }} className="h-full bg-[var(--progressstep-fill-active)] rounded-[var(--radius-pill)] transition-all duration-[var(--motion-duration-standard)]" />
            </div>
          );
        })}
      </div>
      {/* Barre seule : l'étape est annoncée, et de nouveau à chaque changement. */}
      {!showTitleStep && <span role="status" className="sr-only">{`Étape ${currentStep} sur ${totalSteps}`}</span>}
      {showTitleStep && (
        <div className="flex items-end justify-between gap-[var(--progressstep-gap)]">
          <div className="flex items-center gap-[var(--progressstep-gap)] min-w-0">
            <span aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] w-[var(--progressstep-badge-size)] h-[var(--progressstep-badge-size)] bg-[var(--progressstep-badge-bg)] text-[var(--progressstep-badge-text)] text-[length:var(--font-size-16)] font-bold">
              {currentStep}
            </span>
            <span className="text-[length:var(--progressstep-title-font-size)] font-bold leading-[var(--line-height-24)] text-[var(--progressstep-title-text)]">{stepTitle}</span>
          </div>
          <span aria-label={`Étape ${currentStep} sur ${totalSteps}`} className="shrink-0 text-[length:var(--font-size-16)] font-[number:var(--font-weight-regular)] text-[var(--progressstep-counter-text)]">
            <span className="font-bold">{currentStep}</span>/{totalSteps}
          </span>
        </div>
      )}
    </div>
  ),
);
LibappProgressStep.displayName = 'LibappProgressStep';
