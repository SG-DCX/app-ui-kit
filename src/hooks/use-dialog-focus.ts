import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface DialogFocusOptions {
  open: boolean;
  onClose: () => void;
  /** Panneau ou fenêtre, avec `tabIndex={-1}`. */
  panelRef: RefObject<HTMLElement | null>;
  /** `false` : le focus reste libre. Réservé au catalogue. */
  trapFocus: boolean;
  /** Zone où revenir quand le bouton d'origine a disparu entre-temps. */
  returnRef?: RefObject<HTMLElement | null>;
}

/** Règle commune à Drawer et Modal : le focus entre, reste, puis revient au bouton d'origine ; Échap ferme. */
export function useDialogFocus({ open, onClose, panelRef, trapFocus, returnRef }: DialogFocusOptions) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open || !trapFocus) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
      else returnRef?.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
    };
  }, [open, trapFocus, panelRef, returnRef]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      const panel = panelRef.current;
      if (e.key !== 'Tab' || !trapFocus || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (!first || !last) {
        e.preventDefault();
        panel.focus();
      } else if (!panel.contains(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && (current === first || current === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, trapFocus, panelRef]);
}
