import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

export interface LibappSecretcodeProps {
  length?: number;
  filledCount: number;
  onDelete?: () => void;
  className?: string;
}

export const LibappSecretcode: React.FC<LibappSecretcodeProps> = ({
  length = 6,
  filledCount,
  onDelete,
  className = '',
}) => {
  const safeCount = Math.min(length, Math.max(0, filledCount));

  return (
    <div
      role="status"
      aria-label={`${safeCount} chiffres saisis sur ${length}`}
      className={`inline-flex items-center justify-center h-[32px] ${className}`}
    >
      {/* 6x InputSecretcode (32px x 32px, gap 8px) */}
      <div className="flex items-center gap-[8px]">
        {Array.from({ length }).map((_, index) => {
          const isFilled = index < safeCount;
          return (
            <span
              key={index}
              aria-hidden="true"
              className={`flex items-center justify-center w-[32px] h-[32px] rounded-full transition-colors ${
                isFilled
                  ? 'bg-[var(--secretcode-dot-filled-bg)] text-[var(--secretcode-dot-filled-text)]'
                  : 'bg-transparent border border-[var(--secretcode-dot-empty-border)]'
              }`}
            >
              {isFilled && <span className="text-[18px] font-bold leading-none mt-1">*</span>}
            </span>
          );
        })}
      </div>

      {/* 1x Delete (32px x 32px, espacé de 16px) */}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          disabled={safeCount === 0}
          aria-label="Effacer le dernier chiffre"
          className="ml-[16px] flex items-center justify-center w-[32px] h-[32px] bg-transparent border-0 p-0 text-[var(--secretcode-delete-icon)] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)] rounded"
        >
          <AppIcon name="backspace" className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};
