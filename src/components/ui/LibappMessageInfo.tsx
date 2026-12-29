import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButtonLink } from './LibappButtonLink';

export interface LibappMessageInfoLink {
  /** Libellé souligné de l’action. */
  label: string;
  /** Action déclenchée au toucher ou au clavier. */
  onClick: () => void;
}

export interface LibappMessageInfoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Texte d'information affiché à droite de l'icône. */
  message: string;
  /** Titre facultatif, aligné avec le texte et les liens. */
  title?: string;
  /** Actions facultatives intégrées dans le même encart. */
  links?: readonly LibappMessageInfoLink[];
  /** Affiche une croix de fermeture en haut à droite lorsqu'il est fourni. */
  onDismiss?: () => void;
  /** Nom accessible de la croix. */
  dismissLabel?: string;
}

/** Encart Info unique : titre et liens facultatifs dans le même fond bleu, fermeture optionnelle. */
export const LibappMessageInfo = React.forwardRef<HTMLDivElement, LibappMessageInfoProps>(
  ({ message, title, links, onDismiss, dismissLabel = "Fermer l'information", className = '', ...rest }, ref) => (
    <div
      ref={ref}
      role="note"
      {...rest}
      className={`w-full flex items-start gap-[var(--messageinfo-gap)] p-[var(--messageinfo-padding)] rounded-[var(--messageinfo-radius)] border-[length:var(--messageinfo-border-width)] border-[var(--messageinfo-border)] bg-[var(--messageinfo-bg)] ${className}`}
    >
      <AppIcon name="info" size={24} aria-hidden="true" className="shrink-0 text-[var(--messageinfo-icon)]" />
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--messageinfo-gap)]">
        <div className="flex min-w-0 items-start gap-[var(--messageinfo-gap)]">
          {title ? <p className="m-0 min-w-0 flex-1 font-[family-name:var(--font-heading)] text-[length:var(--messageinfo-font-size)] leading-[var(--messageinfo-line-height)] font-[number:var(--messageinfo-title-weight)] text-[var(--messageinfo-title-text)]">{title}</p> : <p className="m-0 min-w-0 flex-1 font-[family-name:var(--font-body)] text-[length:var(--messageinfo-font-size)] leading-[var(--messageinfo-line-height)] font-[number:var(--messageinfo-body-weight)] text-[var(--messageinfo-text)]">{message}</p>}
          {onDismiss && (
            <button type="button" onClick={onDismiss} aria-label={dismissLabel} className="flex h-[var(--messageinfo-close-size)] w-[var(--messageinfo-close-size)] shrink-0 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-[var(--messageinfo-close-icon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]">
              <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--messageinfo-close-artwork-size)]" />
            </button>
          )}
        </div>
        {title && <p className="m-0 font-[family-name:var(--font-body)] text-[length:var(--messageinfo-font-size)] leading-[var(--messageinfo-line-height)] font-[number:var(--messageinfo-body-weight)] text-[var(--messageinfo-text)]">{message}</p>}
        {links && links.length > 0 && (
          <div className="flex min-w-0 flex-col items-start gap-[var(--messageinfo-gap)]">
            {links.map(link => <LibappButtonLink key={link.label} label={link.label} onClick={link.onClick} className="whitespace-normal! justify-start text-left text-[length:var(--messageinfo-link-font-size)]! leading-[var(--messageinfo-link-line-height)]" />)}
          </div>
        )}
      </div>
    </div>
  ),
);
LibappMessageInfo.displayName = 'LibappMessageInfo';
