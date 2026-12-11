import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export type SecretcodeState = 'default' | 'error';

export interface LibappSecretcodeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Nombre de chiffres du code (6 par défaut). */
  length?: number;
  /** Nombre de chiffres déjà saisis. */
  filledCount: number;
  /** Efface un seul chiffre (le dernier). Le bouton n'est jamais désactivé. */
  onDelete?: () => void;
  /** `error` : ronds et effacement en rouge, message affiché sous les ronds. */
  state?: SecretcodeState;
  /** Message d'erreur annoncé au lecteur d'écran (incomplet, code incorrect…). */
  errorMessage?: string;
}

/** Étoile pleine vectorielle à 6 branches, centrée dans le rond. */
const Star = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="libapp-secretcode-star" style={{ width: 'var(--secretcode-star-size)', height: 'var(--secretcode-star-size)' }}>
    <g fill="currentColor">
      {[0, 60, 120].map((r) => <rect key={r} x="6.4" y="0" width="3.2" height="16" rx="1.6" transform={`rotate(${r} 8 8)`} />)}
    </g>
  </svg>
);

export const LibappSecretcode = React.forwardRef<HTMLDivElement, LibappSecretcodeProps>(({
  length = 6,
  filledCount,
  onDelete,
  state = 'default',
  errorMessage,
  className = '',
  ...props
}, ref) => {
  const safeCount = Math.min(length, Math.max(0, filledCount));
  const isError = state === 'error';
  const errorId = React.useId();

  return (
    <div ref={ref} data-state={state} className={`flex flex-col items-center gap-4 ${className}`} {...props}>
      <div className="inline-flex items-center justify-center">
        <div
          role="status"
          aria-label={`${safeCount} chiffres saisis sur ${length}`}
          aria-describedby={isError && errorMessage ? errorId : undefined}
          className="flex items-center gap-[var(--secretcode-gap)]"
        >
          {Array.from({ length }).map((_, index) => {
            const isFilled = index < safeCount;
            const filledBg = isError ? 'var(--secretcode-error-bg)' : 'var(--secretcode-dot-filled-bg)';
            const border = isError ? 'var(--secretcode-error-border)' : 'var(--secretcode-dot-empty-border)';
            return (
              <span
                key={index}
                aria-hidden="true"
                data-filled={isFilled || undefined}
                className="libapp-secretcode-dot flex items-center justify-center rounded-full"
                style={{
                  width: 'var(--secretcode-dot-size)',
                  height: 'var(--secretcode-dot-size)',
                  backgroundColor: isFilled ? filledBg : 'transparent',
                  boxShadow: isFilled ? 'none' : `inset 0 0 0 var(--secretcode-dot-border-width) ${border}`,
                  color: 'var(--secretcode-dot-filled-text)',
                }}
              >
                {isFilled && <Star />}
              </span>
            );
          })}
        </div>

        {onDelete && (
          <button
            type="button"
            onClick={() => { if (safeCount > 0) onDelete(); }}
            aria-label="Effacer le dernier chiffre"
            className="ml-[16px] flex items-center justify-center w-[32px] h-[32px] bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded"
            style={{ color: isError ? 'var(--secretcode-delete-error-icon)' : 'var(--secretcode-delete-icon)' }}
          >
            <AppIcon name="backspace" size={32} />
          </button>
        )}
      </div>

      {isError && errorMessage && (
        <p id={errorId} role="alert" className="m-0 w-full rounded-lg p-4 text-[16px]" style={{ background: 'var(--secretcode-message-bg)', color: 'var(--secretcode-message-text)', fontFamily: 'var(--font-body)' }}>
          {errorMessage}
        </p>
      )}
    </div>
  );
});
LibappSecretcode.displayName = 'LibappSecretcode';
