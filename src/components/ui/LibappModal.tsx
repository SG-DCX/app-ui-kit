import { LibappButton } from './LibappButton';
import React, { useId, useRef } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { useDialogFocus } from '@/hooks/use-dialog-focus';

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
  /** Réservé au catalogue, où la fenêtre s'affiche ouverte dans la page. Toujours `true` dans un écran. */
  trapFocus?: boolean;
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
  trapFocus = true,
}) => {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogFocus({ open, onClose, panelRef, trapFocus });

  if (!open) return null;

  const isCentered = align === 'center';
  // Sans illustration, le titre est à la hauteur de la croix : il s'en écarte, des deux côtés s'il est centré.
  const titleInset = !showCloseButton || illustration ? '' : isCentered ? 'px-[var(--modal-title-inset)]' : 'pr-[var(--modal-title-inset)]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-[var(--layout-margin)]"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--modal-overlay-bg)] transition-opacity"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal={trapFocus}
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative z-10 w-full max-w-[var(--modal-width)] bg-[var(--modal-bg-default)] rounded-[var(--modal-radius)] shadow-[var(--modal-shadow)] focus:outline-none p-[var(--modal-padding)] flex flex-col gap-[var(--modal-gap)] ${
          isCentered ? 'items-center text-center' : 'items-start text-left'
        } ${className}`}
      >
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="libapp-focus-icon absolute top-[var(--modal-close-offset)] right-[var(--modal-close-offset)] flex items-center justify-center size-[var(--modal-close-size)] rounded-[var(--radius-pill)] bg-transparent border-0 text-[var(--modal-close-icon)] cursor-pointer hover:bg-[var(--color-bg-default)]"
          >
            <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--modal-close-icon-size)]" />
          </button>
        )}

        {illustration && (
          <div className="mt-[var(--spacing-4)] flex items-center justify-center">
            {illustration}
          </div>
        )}

        <div className="flex flex-col gap-[var(--modal-text-gap)] w-full">
          <h2
            id={titleId}
            className={`font-[family-name:var(--font-heading)] text-[length:var(--modal-title-font-size)] font-bold leading-[var(--line-height-28)] text-[var(--modal-title-text)] m-0 ${titleInset}`}
          >
            {title}
          </h2>

          {description && (
            <p className="text-[length:var(--modal-body-font-size)] leading-[var(--line-height-24)] text-[var(--modal-body-text)] m-0">
              {description}
            </p>
          )}
        </div>

        {children && <div className="w-full">{children}</div>}

        {(primaryAction || secondaryAction) && (
          <div className="flex flex-col items-center gap-[var(--modal-actions-gap)] w-full pt-[var(--modal-actions-padding-top)]">
            {primaryAction && (
              <LibappButton variant="primary" size="lg" onClick={primaryAction.onClick}>{primaryAction.label}</LibappButton>
            )}

            {secondaryAction && (
              <LibappButton variant="secondary" size="lg" onClick={secondaryAction.onClick}>{secondaryAction.label}</LibappButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
