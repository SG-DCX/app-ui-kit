import React from 'react';
import { X } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappMessageInfoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Texte d'information affiché à droite de l'icône. */
  message: string;
  /** Affiche une croix de fermeture en haut à droite lorsqu'il est fourni. */
  onDismiss?: () => void;
  /** Nom accessible de la croix. */
  dismissLabel?: string;
}

/** Libapp_MessageInfo : encart d'information unique (fond bleu clair, contour bleu, icône info), fermable en option. */
export const LibappMessageInfo = React.forwardRef<HTMLDivElement, LibappMessageInfoProps>(
  ({ message, onDismiss, dismissLabel = "Fermer l'information", className = '', ...rest }, ref) => (
    <div
      ref={ref}
      role="note"
      {...rest}
      className={`w-full flex items-start gap-[var(--messageinfo-gap)] p-[var(--messageinfo-padding)] rounded-[var(--messageinfo-radius)] border border-[var(--messageinfo-border)] bg-[var(--messageinfo-bg)] ${className}`}
    >
      <AppIcon name="info" size={24} aria-hidden="true" className="shrink-0 text-[var(--messageinfo-icon)]" />
      <p
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className="m-0 min-w-0 flex-1 text-[16px] leading-[22px] font-normal text-[var(--messageinfo-text)]"
      >
        {message}
      </p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="flex h-[var(--messageinfo-close-size)] w-[var(--messageinfo-close-size)] shrink-0 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-[var(--messageinfo-close-icon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]"
        >
          <X className="h-full w-full" strokeWidth={1.8} aria-hidden="true" />
        </button>
      )}
    </div>
  ),
);
LibappMessageInfo.displayName = 'LibappMessageInfo';
