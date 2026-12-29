import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappButtonAction } from './LibappButtonAction';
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
      <div className="flex flex-col items-center gap-[var(--cbdetail-text-gap)] text-[length:var(--font-size-14)] leading-[var(--line-height-20)] text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
        <span>
          <span aria-hidden="true">**** **** **** {lastFourDigits.slice(-4)}</span>
          <span className="sr-only">Carte se terminant par {lastFourDigits.slice(-4)}</span>
        </span>
        <span>{holderName}</span>
      </div>

      <div className="flex w-full items-stretch gap-[var(--cbdetail-actions-gap)]">
        <LibappButtonAction label="Changer ma carte" icon={<AppIcon name="sync" size={16} />} onClick={onChangeCard} />
        <LibappButtonAction label="Ajouter une option" icon={<AppIcon name="plus" size={16} />} onClick={onAddOption} />
      </div>
    </div>
  );
};
