import React from 'react';
import { RefreshCw, Plus } from 'lucide-react';

export interface LibappCBDetailProps {
  lastFourDigits: string;
  holderName: string;
  network?: 'VISA' | 'Mastercard';
  onChangeCard?: () => void;
  onAddOption?: () => void;
  className?: string;
}

export const LibappCBDetail: React.FC<LibappCBDetailProps> = ({
  lastFourDigits = '6773',
  holderName = 'Dominique FAVRE',
  network = 'VISA',
  onChangeCard,
  onAddOption,
  className = '',
}) => {
  return (
    <div className={`w-[308px] flex flex-col items-center gap-[16px] ${className}`}>
      {/* CB_base (286px x 176px) */}
      <div className="w-[286px] h-[176px] rounded-[12px] p-4 flex flex-col justify-between bg-gradient-to-br from-[#D8DADF] via-[#B8BCC4] to-[#8E939E] text-[var(--color-text-primary)] shadow-md select-none">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 flex flex-col overflow-hidden rounded-[2px]">
              <span className="h-1/2 bg-[#E9041E]" />
              <span className="h-1/2 bg-[#000000]" />
            </span>
            <span className="text-[10px] font-bold leading-tight tracking-wider text-white drop-shadow-sm">
              SOCIETE
              <br />
              GENERALE
            </span>
          </div>
          <span className="px-1.5 py-0.5 border border-white/80 rounded text-[11px] font-extrabold text-white">
            CB
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[15px] tracking-widest font-medium text-[#15262D]">
              **** **** **** {lastFourDigits}
            </span>
            <span className="text-[14px] font-medium text-[#15262D]">
              {holderName}
            </span>
          </div>
          <span className="text-[18px] font-black italic text-white drop-shadow-sm">
            {network}
          </span>
        </div>
      </div>

      {/* 2x Buttons CB_base (143px x 39px, gap 8px) */}
      <div className="flex items-center justify-center gap-[8px] w-full">
        <button
          type="button"
          onClick={onChangeCard}
          className="w-[143px] h-[39px] px-2 rounded-[8px] bg-[var(--cbdetail-action-bg)] shadow-sm border border-[var(--color-border-disabled)] flex items-center justify-center gap-1.5 text-[13px] font-normal text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <RefreshCw className="w-[16px] h-[16px] shrink-0" />
          <span className="truncate">Changer ma carte</span>
        </button>

        <button
          type="button"
          onClick={onAddOption}
          className="w-[143px] h-[39px] px-2 rounded-[8px] bg-[var(--cbdetail-action-bg)] shadow-sm border border-[var(--color-border-disabled)] flex items-center justify-center gap-1.5 text-[13px] font-normal text-[var(--color-text-primary)] cursor-pointer hover:bg-[var(--color-bg-default)]"
        >
          <Plus className="w-[16px] h-[16px] shrink-0" />
          <span className="truncate">Ajouter une option</span>
        </button>
      </div>
    </div>
  );
};
