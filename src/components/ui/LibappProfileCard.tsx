import '../../theme.css';
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { AppIcon } from '../icons/AppIcon';
import { cn } from '../../lib/utils';

export interface LibappProfileCardProps extends Omit<ComponentPropsWithoutRef<'button'>, 'disabled' | 'children'> {
  name: string;
  subtitle: string;
  lastConnection: string;
  lastConnectionLabel?: string;
  /** Contenu complémentaire après la dernière connexion. */
  children?: ReactNode;
}

/** Carte de profil du Menu : identité navigable et dernière connexion séparée. */
export const LibappProfileCard = forwardRef<HTMLButtonElement, LibappProfileCardProps>(function LibappProfileCard({ name, subtitle, lastConnection, lastConnectionLabel = 'Dernière connexion\u00a0:', children, className, ...props }, ref) {
  return (
    <div className={cn('w-full min-w-0 rounded-[var(--tile-radius)] bg-[var(--color-bg-surface)] p-[var(--tile-padding)] shadow-[var(--tile-shadow)]', className)}>
      <button {...props} ref={ref} type={props.type ?? 'button'} className="libapp-focus-text flex w-full items-center gap-[var(--profilecard-gap)] rounded-[var(--radius-4)] border-0 bg-transparent p-0 text-left text-[var(--color-text-primary)] ">
        <span aria-hidden="true" className="flex size-[var(--icon-size-64)] shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-icon-secondary)] text-[var(--color-text-inverse)]"><AppIcon name="user" size={32} /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-[var(--profilecard-name-gap)]">
            <span className="block min-w-0 flex-1 break-words font-[family-name:var(--font-heading)] font-bold text-[length:var(--grouptile-font-size)] leading-[var(--line-height-22)] text-[var(--grouptile-title-text)]">{name}</span>
            <AppIcon name="chevron-right" variant="compact" size={16} className="shrink-0 text-[var(--color-icon-secondary)]" />
          </span>
          <span className="block break-words font-[family-name:var(--font-body)] text-[length:var(--grouptile-font-size)] leading-[var(--line-height-22)] text-[var(--grouptile-subtitle-text)]">{subtitle}</span>
        </span>
      </button>
      <p className="mb-0 mt-[var(--profilecard-section-gap)] border-t-[length:var(--profilecard-divider-width)] border-[var(--grouptile-divider-color)] pt-[var(--grouptile-gap)] font-[family-name:var(--font-body)] text-[length:var(--grouptile-font-size)] leading-[var(--line-height-22)] text-[var(--color-text-primary)]"><strong className="font-semibold">{lastConnectionLabel}</strong> {lastConnection}</p>
      {children}
    </div>
  );
});