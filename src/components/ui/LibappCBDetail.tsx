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
    <div className={`w-[308px] flex flex-col items-center gap-[16px] ${className}`}>
      {/* CB_base (286px x 176px) */}
      <img src={getCardIllustration(type).url} alt={`Carte ${type}`} width={286} height={176} className="w-[286px] h-[176px] rounded-[12px] object-contain select-none" />
      <div className="flex flex-col items-center gap-1 text-[14px] text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
        <span>**** **** **** {lastFourDigits.slice(-4)}</span>
        <span>{holderName}</span>
      </div>

      {/* 2x Buttons CB_base (143px x 39px, gap 8px) */}
      <div className="flex items-center justify-center gap-[8px] w-full">
        <button
          type="button"
          onClick={onChangeCard}
          className="w-[143px] h-[39px] px-2 rounded-[8px] bg-[var(--cbdetail-action-bg)] shadow-sm border border-[var(--color-border-disabled)] flex items-center justify-center gap-1.5 text-[13px] font-semibold text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="sync" className="w-[16px] h-[16px] shrink-0" />
          <span className="truncate">Changer ma carte</span>
        </button>

        <button
          type="button"
          onClick={onAddOption}
          className="w-[143px] h-[39px] px-2 rounded-[8px] bg-[var(--cbdetail-action-bg)] shadow-sm border border-[var(--color-border-disabled)] flex items-center justify-center gap-1.5 text-[13px] font-semibold text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <AppIcon name="plus" className="w-[16px] h-[16px] shrink-0" />
          <span className="truncate">Ajouter une option</span>
        </button>
      </div>
    </div>
  );
};
