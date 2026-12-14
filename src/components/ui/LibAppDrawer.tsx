import { LibappHomeIndicator } from './LibappHomeIndicator';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface LibAppDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  showHandle?: boolean;
  showCloseButton?: boolean;
  children: React.ReactNode;
  className?: string;
  collapsedContent?: React.ReactNode;
}

export const LibAppDrawer: React.FC<LibAppDrawerProps> = ({
  open,
  onClose,
  title,
  showHandle = true,
  showCloseButton = true,
  children,
  className = '',
  collapsedContent,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return collapsedContent ? (
    <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[390px] -translate-x-1/2 rounded-t-[var(--drawer-radius-top)] bg-[var(--drawer-bg-default)] shadow-[var(--drawer-shadow)] pb-[env(safe-area-inset-bottom,0px)]">
      {collapsedContent}
      <LibappHomeIndicator />
    </div>
  ) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'libapp-drawer-title' : undefined}
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--drawer-overlay-bg)] transition-opacity"
      />

      <div
        className={`relative z-10 w-full max-w-[390px] max-h-[85vh] flex flex-col bg-[var(--drawer-bg-default)] rounded-t-[16px] shadow-[var(--drawer-shadow)] pt-3 pb-[env(safe-area-inset-bottom,0px)] px-4 ${className}`}
      >
        {showHandle && (
          <div className="flex justify-center pb-3">
            <span
              aria-hidden="true"
              className="w-9 h-1 rounded-full bg-[var(--drawer-handle-bg)] opacity-40"
            />
          </div>
        )}

        {(title || showCloseButton) && (
          <div className="flex items-center justify-between gap-3 pb-3">
            {title ? (
              <h2
                id="libapp-drawer-title"
                className="text-[18px] font-bold leading-snug text-[var(--drawer-title-text)] m-0"
              >
                {title}
              </h2>
            ) : (
              <span />
            )}

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="flex items-center justify-center w-8 h-8 -mr-1.5 rounded-full bg-transparent border-0 text-[var(--drawer-close-icon)] cursor-pointer hover:bg-[var(--color-bg-default)]"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            )}
          </div>
        )}

        <div className="overflow-y-auto text-[14px] text-[var(--drawer-body-text)]">
          {children}
        </div>
        <LibappHomeIndicator className="shrink-0" />
      </div>
    </div>
  );
};
