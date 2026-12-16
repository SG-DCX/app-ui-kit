import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { AppIcon } from '../icons/AppIcon';
import { LibappButtonIcon } from './LibappButtonIcon';

/** Notification d’alerting uniquement, dans le carrousel partagé avec les bannières Revive. */
export interface LibappReviveHomeProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  title: string;
  info: string;
  date: string;
  icon?: ReactNode;
  onClick?: () => void;
  onDismiss: () => void;
  dismissLabel?: string;
}

export const LibappReviveHome = forwardRef<HTMLElement, LibappReviveHomeProps>(function LibappReviveHome({
  title, info, date, icon, onClick, onDismiss,
  dismissLabel = 'Fermer la notification', className = '', ...props
}, ref) {
  const content = <>
    <span aria-hidden="true" className="flex h-[var(--revivehome-visual-size)] w-[var(--revivehome-visual-size)] shrink-0 items-center justify-center rounded-[var(--revivehome-radius)] bg-[var(--revivehome-visual-bg)] text-[var(--color-icon-primary)]">
      {icon ?? <AppIcon name="wallet" size={32} />}
    </span>
    <div className="flex min-w-0 flex-1 flex-col gap-[var(--revivehome-text-gap)]">
      <span className="text-[var(--color-text-secondary)]">{info}</span>
      <h3 className="m-0 text-[length:var(--revivehome-font-size)] font-[family-name:var(--font-heading)] text-[var(--color-text-primary)] font-bold leading-[var(--revivehome-title-line-height)]">{title}</h3>
    </div>
  </>;
  return <article ref={ref} {...props} className={`w-[var(--revivehome-width)] min-h-[var(--revivehome-height)] shrink-0 rounded-[var(--revivehome-radius)] bg-[var(--color-bg-surface)] shadow-[var(--shadow-elevated)] flex flex-col gap-[var(--revivehome-gap)] pl-[var(--revivehome-padding-left)] pr-[var(--revivehome-padding-right)] py-[var(--revivehome-padding-y)] font-[family-name:var(--font-body)] text-[length:var(--revivehome-font-size)] leading-[var(--revivehome-line-height)] ${className}`}>
    <div className="flex items-center justify-between gap-[var(--revivehome-text-gap)]">
      <span className="text-[var(--color-text-secondary)]">{date}</span>
      <LibappButtonIcon variantStyle="Tertiary" icon={<X aria-hidden="true" />} aria-label={dismissLabel} onClick={onDismiss} className="h-[var(--revivehome-close-size)]! w-[var(--revivehome-close-size)]! p-0! -mr-[var(--revivehome-close-offset)] text-[var(--color-icon-primary)]!" />
    </div>
    {onClick ? <button type="button" onClick={onClick} className="flex w-full items-center gap-[var(--revivehome-gap)] border-0 bg-transparent p-0 text-left cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]">{content}</button> : <div className="flex items-center gap-[var(--revivehome-gap)]">{content}</div>}
  </article>;
});
