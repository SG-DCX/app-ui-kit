import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { cn } from '@/lib/utils';

/** `CompteDetail À venir` : opération non comptabilisée, contour en pointillé sans ombre ni opacité (contraste RAAM). */
export type TileType = 'Simple' | 'CompteDetail' | 'CompteDetail À venir' | 'Tile Avatar' | 'SoBot';

export interface LibappTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'> {
  type?: TileType;
  title: string;
  subtitle?: string;
  amount?: string;
  /** CompteDetail : `positive` affiche un montant reçu en vert. */
  amountTone?: 'default' | 'positive';
  avatarInitials?: string;
  leadingIcon?: React.ReactNode;
  /** SoBot: source-sized pictogram without its colored square in plain presentation. */
  visualVariant?: 'surface' | 'plain';
  /** Remplace le chevron droit, par exemple par un chevron haut sur un volet replié. */
  trailingIcon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const LibappTile = React.forwardRef<HTMLDivElement, LibappTileProps>(function LibappTile({
  type = 'CompteDetail',
  title,
  subtitle,
  amount,
  amountTone = 'default',
  avatarInitials = 'AZ',
  leadingIcon,
  visualVariant = 'surface',
  trailingIcon,
  onClick,
  className = '',
  ...props
}, ref) {
  const isUpcoming = type === 'CompteDetail À venir';
  const isAvatar = type === 'Tile Avatar';
  const isSoBot = type === 'SoBot';

  const heightClass = type === 'Simple' ? 'min-h-[var(--tile-simple-height)]' : isAvatar ? 'min-h-[var(--tile-avatar-height)]' : isSoBot ? visualVariant === 'plain' ? 'min-h-[calc(var(--icon-size-32)+var(--tile-padding)*2)]' : 'min-h-[var(--tile-assistant-height)]' : 'min-h-[var(--tile-account-height)]';

  return (
    <div
      {...props}
      ref={ref}
      className={cn(`w-full max-w-[var(--tile-width)] ${heightClass} rounded-[var(--tile-radius)] flex transition-colors ${
        isUpcoming
          ? 'bg-[var(--color-bg-surface)] border-[length:var(--tile-border-width)] border-dashed border-[var(--color-border-tertiary)]'
          : 'bg-[var(--color-bg-surface)] shadow-[var(--tile-shadow)]'
      }`, className)}
    >
      {React.createElement(onClick ? 'button' : 'div', {
        ...(onClick ? { type: 'button', onClick } : {}),
        className: 'libapp-focus flex w-full flex-1 items-center justify-between gap-[var(--tile-gap)] rounded-[var(--tile-radius)] border-0 bg-transparent p-[var(--tile-padding)] text-left ',
      }, <>
      {/* Leading slot */}
      <div className="flex items-center gap-[var(--tile-gap)] min-w-0">
        {isAvatar ? (
          <div className="size-[var(--tile-avatar-size)] rounded-[var(--radius-pill)] bg-[var(--tile-avatar-bg)] text-[var(--color-text-inverse)] flex items-center justify-center font-[family-name:var(--font-heading)] text-[length:var(--font-size-24)] leading-[var(--line-height-32)] font-bold shrink-0">
            {avatarInitials}
          </div>
        ) : isSoBot ? (
          <div className={cn("text-[var(--color-icon-primary)] flex items-center justify-center shrink-0", visualVariant === 'plain' ? "size-[var(--icon-size-32)]" : "size-[var(--icon-size-48)] rounded-[var(--tile-radius)] bg-[var(--color-bg-brand-light)]")}>
            {leadingIcon ?? <AppIcon name="chat" size={24} />}
          </div>
        ) : type === 'CompteDetail' && leadingIcon ? (
          <div data-part="leading-visual" className="flex shrink-0 items-center justify-center">{leadingIcon}</div>
        ) : null}

        <div className="min-w-0 flex flex-col gap-[var(--tile-text-gap)]">
          <span
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className={cn('text-[length:var(--tile-font-size)] leading-[var(--line-height-22)] text-[var(--color-text-primary)]', type === 'CompteDetail' || isUpcoming ? 'font-semibold' : 'font-bold')}
          >
            {title}
          </span>
          {subtitle && (
            <span
              style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
              className="text-[length:var(--tile-font-size)] leading-[var(--line-height-22)] text-[var(--tile-subtitle-text)]"
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Trailing slot */}
      <div className="shrink-0 flex items-center">
        {(type === 'CompteDetail' || isUpcoming) && amount ? (
          <span
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className={cn('text-[length:var(--tile-font-size)] leading-[var(--line-height-22)] font-semibold whitespace-nowrap', amountTone === 'positive' ? 'text-[var(--tile-amount-positive)]' : 'text-[var(--color-text-primary)]')}
          >
            {amount}
          </span>
        ) : trailingIcon ? (
          <span data-part="trailing-icon" className="flex shrink-0 text-[var(--color-icon-primary)]">{trailingIcon}</span>
        ) : (
          <AppIcon name="chevron-right" variant="compact" size={16} className="shrink-0 text-[var(--color-icon-secondary)]" />
        )}
      </div>
      </>)}
    </div>
  );
});
