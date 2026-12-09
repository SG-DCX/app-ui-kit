import React from 'react';
import { MessageCircleQuestion } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';

export type TileType = 'CompteDetail' | 'CompteDetail Disabled' | 'Tile Avatar' | 'SoBot';

export interface LibappTileProps {
  type?: TileType;
  title: string;
  subtitle?: string;
  amount?: string;
  avatarInitials?: string;
  leadingIcon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const LibappTile: React.FC<LibappTileProps> = ({
  type = 'CompteDetail',
  title,
  subtitle,
  amount,
  avatarInitials = 'AZ',
  leadingIcon,
  onClick,
  className = '',
}) => {
  const isDisabled = type === 'CompteDetail Disabled';
  const isAvatar = type === 'Tile Avatar';
  const isSoBot = type === 'SoBot';

  const heightClass = isAvatar ? 'min-h-[96px]' : isSoBot ? 'min-h-[80px]' : 'min-h-[76px]';

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`w-full max-w-[358px] ${heightClass} p-[16px] rounded-[12px] flex items-center justify-between gap-3 transition-colors ${
        isDisabled
          ? 'bg-transparent border border-dashed border-[var(--color-border-tertiary)] opacity-75'
          : 'bg-[var(--color-bg-surface)] shadow-[var(--shadow-elevated)] border border-[var(--color-border-disabled)]'
      } ${onClick ? 'cursor-pointer hover:bg-[var(--color-bg-status-neutral)]' : ''} ${className}`}
    >
      {/* Leading slot */}
      <div className="flex items-center gap-3 min-w-0">
        {isAvatar ? (
          <div className="w-[64px] h-[64px] rounded-full bg-[var(--primitive-color-blue-900)] text-[var(--color-text-inverse)] flex items-center justify-center text-[20px] font-bold shrink-0">
            {avatarInitials}
          </div>
        ) : isSoBot ? (
          <div className="w-[48px] h-[48px] rounded-[10px] bg-[var(--color-bg-brand-light)] text-[var(--color-icon-brand-default)] flex items-center justify-center shrink-0">
            {leadingIcon ?? <MessageCircleQuestion className="w-6 h-6" />}
          </div>
        ) : (
          <div className="w-[32px] h-[32px] rounded-full bg-[var(--color-bg-brand-light)] text-[var(--color-icon-primary)] flex items-center justify-center shrink-0">
            {leadingIcon ?? <AppIcon name="credit-card" className="w-4 h-4" />}
          </div>
        )}

        <div className="min-w-0 flex flex-col gap-0.5">
          <span
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className="text-[14px] font-bold text-[var(--color-text-primary)] truncate"
          >
            {title}
          </span>
          {subtitle && (
            <span
              style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
              className="text-[14px] text-[var(--color-text-secondary)] truncate"
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Trailing slot */}
      <div className="shrink-0 flex items-center">
        {(type === 'CompteDetail' || isDisabled) && amount ? (
          <span
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className="text-[14px] font-semibold text-[var(--color-text-primary)] whitespace-nowrap"
          >
            {amount}
          </span>
        ) : (
          <AppIcon name="chevron-down" className="w-[16px] h-[16px] -rotate-90 text-[var(--color-icon-secondary)]" />
        )}
      </div>
    </div>
  );
};
