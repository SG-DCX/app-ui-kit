import { LibappHomeIndicator } from './LibappHomeIndicator';
import React, { useId, useRef, useState } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { useDialogFocus } from '@/hooks/use-dialog-focus';

export interface LibAppDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Obligatoire : c'est le nom que le lecteur d'écran annonce à l'ouverture. */
  title: string;
  /** `false` masque le titre à l'écran ; il reste lu par le lecteur d'écran. */
  showTitle?: boolean;
  showHandle?: boolean;
  /** Ne masquer la croix que si le contenu offre un bouton qui ferme le panneau. */
  showCloseButton?: boolean;
  children: React.ReactNode;
  className?: string;
  collapsedContent?: React.ReactNode;
  /** Réservé au catalogue, où le panneau s'affiche ouvert dans la page. Toujours `true` dans un écran. */
  trapFocus?: boolean;
}

/** Le geste ferme le panneau au-delà d'un quart de sa hauteur, ou s'il est rapide (px/ms). */
const SWIPE_RATIO = 0.25;
const SWIPE_VELOCITY = 0.5;

export const LibAppDrawer: React.FC<LibAppDrawerProps> = ({
  open,
  onClose,
  title,
  showTitle = true,
  showHandle = true,
  showCloseButton = true,
  children,
  className = '',
  collapsedContent,
  trapFocus = true,
}) => {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const collapsedRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ y: number; time: number } | null>(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  // L'aperçu replié disparaît à l'ouverture : au retour, le focus vise le bouton du nouvel aperçu.
  useDialogFocus({ open, onClose, panelRef, trapFocus, returnRef: collapsedRef });

  const startSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    swipe.current = { y: e.clientY, time: e.timeStamp };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
  };
  const moveSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipe.current) setOffset(Math.max(0, e.clientY - swipe.current.y));
  };
  const endSwipe = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const start = swipe.current;
    if (!start) return;
    swipe.current = null;
    setDragging(false);
    setOffset(0);
    const distance = e.clientY - start.y;
    const height = panelRef.current?.offsetHeight ?? 0;
    const fast = distance / Math.max(1, e.timeStamp - start.time) > SWIPE_VELOCITY;
    if (!cancelled && distance > 0 && (distance > height * SWIPE_RATIO || fast)) onClose();
  };

  if (!open) return collapsedContent ? (
    <div ref={collapsedRef} className="fixed bottom-0 left-1/2 z-30 w-full max-w-[var(--drawer-width)] -translate-x-1/2 rounded-t-[var(--drawer-radius-top)] bg-[var(--drawer-bg-default)] shadow-[var(--drawer-shadow)] pb-[env(safe-area-inset-bottom,0px)]">
      {collapsedContent}
      <LibappHomeIndicator />
    </div>
  ) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--drawer-overlay-bg)] transition-opacity"
      />

      {/* La hauteur suit le contenu ; 85 % de l'écran au plus, pour garder la page visible derrière. */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={trapFocus}
        aria-labelledby={titleId}
        tabIndex={-1}
        style={offset ? { transform: `translateY(${offset}px)` } : undefined}
        className={`relative z-10 w-full max-w-[var(--drawer-width)] max-h-[85vh] flex flex-col bg-[var(--drawer-bg-default)] rounded-t-[var(--drawer-radius-top)] shadow-[var(--drawer-shadow)] pb-[env(safe-area-inset-bottom,0px)] px-[var(--drawer-padding-x)] focus:outline-none ${
          dragging ? '' : 'transition-transform duration-[var(--motion-duration-standard)] ease-[var(--motion-easing-standard)] motion-reduce:transition-none'
        } ${className}`}
      >
        {/* Zone du geste : la poignée et l'en-tête. Le contenu garde son défilement. */}
        <div
          data-drawer-swipe
          onPointerDown={startSwipe}
          onPointerMove={moveSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={(e) => endSwipe(e, true)}
          className="-mx-[var(--drawer-padding-x)] shrink-0 touch-none px-[var(--drawer-padding-x)] pt-[var(--drawer-padding-top)]"
        >
          {showHandle && (
            <div className="flex justify-center pb-[var(--drawer-section-gap)]">
              <span
                aria-hidden="true"
                className="w-[var(--drawer-handle-width)] h-[var(--drawer-handle-height)] rounded-[var(--radius-pill)] bg-[var(--drawer-handle-bg)] opacity-[var(--drawer-handle-opacity)]"
              />
            </div>
          )}

          {!showTitle && <h2 id={titleId} className="sr-only">{title}</h2>}
          {(showTitle || showCloseButton) && (
            <div className="flex items-center justify-between gap-[var(--drawer-header-gap)] pb-[var(--drawer-section-gap)]">
              {showTitle ? (
                <h2
                  id={titleId}
                  className="min-w-0 font-[family-name:var(--font-heading)] text-[length:var(--drawer-title-font-size)] font-bold leading-[var(--line-height-28)] text-[var(--drawer-title-text)] m-0"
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
                  className="libapp-focus-icon flex shrink-0 items-center justify-center size-[var(--drawer-close-size)] -mr-[var(--spacing-8)] rounded-[var(--radius-pill)] bg-transparent border-0 text-[var(--drawer-close-icon)] cursor-pointer hover:bg-[var(--color-bg-default)]"
                >
                  <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--drawer-close-icon-size)]" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* 4 px de débord : l’anneau de focus du contenu n’est pas coupé par le défilement. */}
        <div className="-mx-[var(--spacing-4)] px-[var(--spacing-4)] overflow-y-auto overscroll-contain text-[length:var(--drawer-body-font-size)] leading-[var(--line-height-24)] text-[var(--drawer-body-text)]">
          {children}
        </div>
        <LibappHomeIndicator className="shrink-0" />
      </div>
    </div>
  );
};
