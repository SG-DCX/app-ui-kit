import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalAction {
  label: string;
  onClick: () => void;
}

export interface LibappModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  illustration?: React.ReactNode;
  showCloseButton?: boolean;
  align?: 'center' | 'left';
  primaryAction?: ModalAction;
  secondaryAction?: ModalAction;
  children?: React.ReactNode;
  className?: string;
}

export const LibappModal: React.FC<LibappModalProps> = ({
  open,
  onClose,
  title,
  description,
  illustration,
  showCloseButton = true,
  align = 'center',
  primaryAction,
  secondaryAction,
  children,
  className = '',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isCentered = align === 'center';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="libapp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--modal-overlay-bg)] transition-opacity"
      />

      <div
        className={`relative z-10 w-full max-w-[358px] bg-[var(--modal-bg-default)] rounded-[16px] shadow-xl p-6 flex flex-col gap-4 ${
          isCentered ? 'items-center text-center' : 'items-start text-left'
        } ${className}`}
      >
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-3.5 right-3.5 flex items-center justify-center w-8 h-8 rounded-full bg-transparent border-0 text-[var(--modal-close-icon)] cursor-pointer hover:bg-[var(--color-bg-default)]"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        )}

        {illustration && (
          <div className="mt-1 flex items-center justify-center">
            {illustration}
          </div>
        )}

        <div className="flex flex-col gap-2 w-full">
          <h2
            id="libapp-modal-title"
            className="text-[18px] font-bold leading-snug text-[var(--modal-title-text)] m-0"
          >
            {title}
          </h2>

          {description && (
            <p className="text-[14px] leading-relaxed text-[var(--modal-body-text)] m-0">
              {description}
            </p>
          )}
        </div>

        {children && <div className="w-full">{children}</div>}

        {(primaryAction || secondaryAction) && (
          <div className="flex flex-col items-center gap-2.5 w-full pt-2">
            {primaryAction && (
              <button
                type="button"
                onClick={primaryAction.onClick}
                className="w-full max-w-[var(--button-lg-max-width)] h-[48px] rounded-[9999px] bg-[var(--button-primary-bg-default)] text-[var(--button-primary-text-default)] text-[15px] font-semibold border-0 cursor-pointer transition-opacity hover:opacity-90"
              >
                {primaryAction.label}
              </button>
            )}

            {secondaryAction && (
              <button
                type="button"
                onClick={secondaryAction.onClick}
                className="w-full max-w-[var(--button-lg-max-width)] h-[40px] rounded-[9999px] bg-transparent border border-[var(--button-secondary-border-default)] text-[var(--button-secondary-text-default)] text-[14px] font-semibold cursor-pointer transition-colors hover:bg-[var(--color-bg-default)]"
              >
                {secondaryAction.label}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
