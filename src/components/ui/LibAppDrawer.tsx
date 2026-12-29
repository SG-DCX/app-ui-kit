import { LibappHomeIndicator } from './LibappHomeIndicator';
import React, { useEffect } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';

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
    <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[var(--drawer-width)] -translate-x-1/2 rounded-t-[var(--drawer-radius-top)] bg-[var(--drawer-bg-default)] shadow-[var(--drawer-shadow)] pb-[env(safe-area-inset-bottom,0px)]">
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
        className={`relative z-10 w-full max-w-[var(--drawer-width)] max-h-[85vh] flex flex-col bg-[var(--drawer-bg-default)] rounded-t-[var(--drawer-radius-top)] shadow-[var(--drawer-shadow)] pt-[var(--drawer-padding-top)] pb-[env(safe-area-inset-bottom,0px)] px-[var(--drawer-padding-x)] ${className}`}
      >
        {showHandle && (
          <div className="flex justify-center pb-[var(--drawer-section-gap)]">
            <span
              aria-hidden="true"
              className="w-[var(--drawer-handle-width)] h-[var(--drawer-handle-height)] rounded-[var(--radius-pill)] bg-[var(--drawer-handle-bg)] opacity-[var(--drawer-handle-opacity)]"
            />
          </div>
        )}

        {(title || showCloseButton) && (
          <div className="flex items-center justify-between gap-[var(--drawer-header-gap)] pb-[var(--drawer-section-gap)]">
            {title ? (
              <h2
                id="libapp-drawer-title"
                className="text-[length:var(--drawer-title-font-size)] font-bold leading-[var(--line-height-24)] text-[var(--drawer-title-text)] m-0"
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
                className="libapp-focus-icon flex items-center justify-center size-[var(--drawer-close-size)] -mr-[var(--spacing-8)] rounded-[var(--radius-pill)] bg-transparent border-0 text-[var(--drawer-close-icon)] cursor-pointer hover:bg-[var(--color-bg-default)]"
              >
                <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--drawer-close-icon-size)]" />
              </button>
            )}
          </div>
        )}

        {/* 4 px de débord : l’anneau de focus du contenu n’est pas coupé par le défilement. */}
        <div className="-mx-[var(--spacing-4)] px-[var(--spacing-4)] overflow-y-auto text-[length:var(--drawer-body-font-size)] text-[var(--drawer-body-text)]">
          {children}
        </div>
        <LibappHomeIndicator className="shrink-0" />
      </div>
    </div>
  );
};
