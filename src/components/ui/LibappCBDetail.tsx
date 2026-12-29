import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { getCardIllustration, type CardType } from '@/assets/cards/catalog';

export interface LibappCBDetailProps {
  lastFourDigits: string;
  holderName: string;
  network?: 'VISA' | 'Mastercard';
  cardType?: CardType;
  onChangeCard?: () => void;
  onAddOption?: () => void;
  className?: string;
}

export const LibappCBDetail: React.FC<LibappCBDetailProps> = ({
  lastFourDigits = '6773',
  holderName = 'Dominique FAVRE',
  network = 'VISA',
  cardType,
  onChangeCard,
  onAddOption,
  className = '',
}) => {
  const type = cardType ?? (network === 'Mastercard' ? 'Mastercard' : 'Visa');
  return (
    <div className={`w-[var(--cbdetail-width)] flex flex-col items-center gap-[var(--cbdetail-gap)] ${className}`}>
      {/* CB_base (286px x 176px) */}
      <img src={getCardIllustration(type).url} alt={`Carte ${type}`} width={286} height={176} className="w-[var(--cbdetail-visual-width)] h-[var(--cbdetail-visual-height)] rounded-[var(--cbdetail-visual-radius)] object-contain select-none" />
      <div className="flex flex-col items-center gap-[var(--cbdetail-text-gap)] text-[length:var(--font-size-14)] text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
        <span>**** **** **** {lastFourDigits.slice(-4)}</span>
        <span>{holderName}</span>
      </div>

      {/* 2x Buttons CB_base (143px x 39px, gap 8px) */}
      <div className="flex items-center justify-center gap-[var(--cbdetail-actions-gap)] w-full">
        <button
          type="button"
          onClick={onChangeCard}
          className="libapp-focus w-[var(--cbdetail-action-width)] min-h-[var(--cbdetail-action-height)] px-[var(--cbdetail-action-padding-x)] rounded-[var(--cbdetail-action-radius)] bg-[var(--cbdetail-action-bg)] shadow-[var(--shadow-elevated)] border-[length:var(--cbdetail-action-border-width)] border-[var(--color-border-disabled)] flex items-center justify-center gap-[var(--cbdetail-action-gap)] text-[length:var(--font-size-13)] font-semibold text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="sync" className="size-[var(--size-icon-16)] shrink-0" />
          <span className="min-w-0 text-center">Changer ma carte</span>
        </button>

        <button
          type="button"
          onClick={onAddOption}
          className="libapp-focus w-[var(--cbdetail-action-width)] min-h-[var(--cbdetail-action-height)] px-[var(--cbdetail-action-padding-x)] rounded-[var(--cbdetail-action-radius)] bg-[var(--cbdetail-action-bg)] shadow-[var(--shadow-elevated)] border-[length:var(--cbdetail-action-border-width)] border-[var(--color-border-disabled)] flex items-center justify-center gap-[var(--cbdetail-action-gap)] text-[length:var(--font-size-13)] font-semibold text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="plus" className="size-[var(--size-icon-16)] shrink-0" />
          <span className="min-w-0 text-center">Ajouter une option</span>
        </button>
      </div>
    </div>
  );
};
