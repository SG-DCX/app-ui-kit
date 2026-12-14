import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappMessageInfoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Texte d'information affiché à droite de l'icône. */
  message: string;
}

/** Libapp_MessageInfo : encart d'information unique (fond bleu clair, contour bleu, icône info). */
export const LibappMessageInfo = React.forwardRef<HTMLDivElement, LibappMessageInfoProps>(
  ({ message, className = '', ...rest }, ref) => (
    <div
      ref={ref}
      role="note"
      {...rest}
      className={`w-full flex items-start gap-[var(--messageinfo-gap)] p-[var(--messageinfo-padding)] rounded-[var(--messageinfo-radius)] border border-[var(--messageinfo-border)] bg-[var(--messageinfo-bg)] ${className}`}
    >
      <AppIcon name="info" size={24} aria-hidden="true" className="shrink-0 text-[var(--messageinfo-icon)]" />
      <p
        style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
        className="m-0 min-w-0 text-[16px] leading-[22px] font-normal text-[var(--messageinfo-text)]"
      >
        {message}
      </p>
    </div>
  ),
);
LibappMessageInfo.displayName = 'LibappMessageInfo';
