import React from 'react';
import { createPortal } from 'react-dom';
import { LibappHomeIndicator } from './LibappHomeIndicator';
import { LibappStatusBar } from './LibappStatusBar';
import { Tooltips, type TooltipsProps } from './Tooltips';
import { tooltipArrowOffset } from '../../lib/tooltip-arrow';

interface SpotlightLayout {
  left: number;
  top: number;
  viewportWidth: number;
  viewportHeight: number;
  hole: { x: number; y: number; width: number; height: number; radius: number };
  holes: { x: number; y: number; width: number; height: number; radius: number }[];
  tooltip: { x: number; y: number };
  arrowOffset: number;
}

export interface TooltipsSpotlightProps extends Omit<TooltipsProps, 'onClose'> {
  open: boolean;
  /** Élément à laisser visible et interactif dans la découpe. */
  targetRef: React.RefObject<HTMLElement | null>;
  /** Autres cibles distinctes et non superposées ; la bulle pointe vers leur ensemble. */
  additionalTargetRefs?: readonly React.RefObject<HTMLElement | null>[];
  /** Découpe par cible ou cadre unique englobant toutes les cibles. */
  spotlightMode?: 'separate' | 'grouped';
  /** Cadre mobile à couvrir ; sans valeur, le voile couvre le viewport. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Ferme sur le voile sans activer l’élément situé dessous ; défaut false. */
  dismissOnBackdrop?: boolean;
  /** Limite le cadre à sa partie visible après défilement ; défaut false. */
  viewportBounded?: boolean;
  onClose: () => void;
}

const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EMPTY_TARGETS: readonly React.RefObject<HTMLElement | null>[] = [];

const focusableElements = (root: HTMLElement | null): HTMLElement[] => {
  if (!root) return [];
  const children = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE));
  return root.matches(FOCUSABLE) ? [root, ...children] : children;
};

const pixels = (styles: CSSStyleDeclaration, name: string) => Number.parseFloat(styles.getPropertyValue(name)) || 0;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

/** Chemin arrondi soustrait du rectangle extérieur avec la règle evenodd. */
const roundedRectPath = (x: number, y: number, width: number, height: number, radius: number) => {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  return `M ${x + r} ${y} H ${x + width - r} A ${r} ${r} 0 0 1 ${x + width} ${y + r} V ${y + height - r} A ${r} ${r} 0 0 1 ${x + width - r} ${y + height} H ${x + r} A ${r} ${r} 0 0 1 ${x} ${y + height - r} V ${y + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
};

/**
 * Étape de visite guidée : voile #010035 à 60 %, découpe interactive autour de la cible
 * et barres système claires au-dessus du voile. Composer avec la cible dans le même cadre.
 */
export const TooltipsSpotlight = React.forwardRef<HTMLDivElement, TooltipsSpotlightProps>(function TooltipsSpotlight(
  {
    open,
    targetRef,
    additionalTargetRefs = EMPTY_TARGETS,
    spotlightMode = 'separate',
    containerRef,
    title,
    description,
    position = 'Bottom',
    dismissOnBackdrop = false,
    viewportBounded = false,
    onClose,
    className = '',
    style,
    ...tooltipProps
  },
  forwardedRef,
) {
  const [mounted, setMounted] = React.useState(false);
  const [layout, setLayout] = React.useState<SpotlightLayout | null>(null);
  const localTooltipRef = React.useRef<HTMLDivElement | null>(null);
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  const targetRefs = React.useMemo(() => [targetRef, ...additionalTargetRefs], [targetRef, additionalTargetRefs]);

  const setTooltipRef = React.useCallback((node: HTMLDivElement | null) => {
    localTooltipRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }, [forwardedRef]);

  React.useEffect(() => setMounted(true), []);

  const updateLayout = React.useCallback(() => {
    if (!open || !mounted || typeof document === 'undefined') return;
    const target = targetRef.current;
    const tooltip = localTooltipRef.current;
    if (!target || !tooltip) return;

    const container = containerRef?.current ?? null;
    const bounds = container?.getBoundingClientRect();
    const origin = { left: bounds?.left ?? 0, top: viewportBounded ? Math.max(0, bounds?.top ?? 0) : bounds?.top ?? 0 };
    const targetBoxes = targetRefs.flatMap(ref => ref.current ? [ref.current.getBoundingClientRect()] : []);
    const viewportWidth = container?.clientWidth ?? window.innerWidth;
    const viewportHeight = viewportBounded ? Math.max(0, Math.min(bounds?.bottom ?? window.innerHeight, window.innerHeight) - origin.top) : container?.clientHeight ?? window.innerHeight;
    const styles = getComputedStyle(container ?? document.documentElement);
    const padding = pixels(styles, '--tooltip-spotlight-padding');
    const radius = pixels(styles, '--tooltip-spotlight-radius');
    const gap = pixels(styles, '--tooltip-spotlight-gap');
    const margin = pixels(styles, '--tooltip-viewport-margin');

    const holes = targetBoxes.map(box => ({
      x: box.left - origin.left - padding,
      y: box.top - origin.top - padding,
      width: box.width + padding * 2,
      height: box.height + padding * 2,
      radius,
    }));
    const left = Math.min(...holes.map(hole => hole.x));
    const top = Math.min(...holes.map(hole => hole.y));
    const hole = { x: left, y: top, width: Math.max(...holes.map(hole => hole.x + hole.width)) - left, height: Math.max(...holes.map(hole => hole.y + hole.height)) - top, radius };
    const tooltipWidth = tooltip.offsetWidth || pixels(styles, '--tooltip-width');
    const tooltipHeight = tooltip.offsetHeight;
    let x = hole.x + hole.width / 2 - tooltipWidth / 2;
    let y = hole.y - gap - tooltipHeight;

    if (position === 'Top') y = hole.y + hole.height + gap;
    if (position === 'Left' || position === 'Right') {
      x = position === 'Left' ? hole.x + hole.width + gap : hole.x - gap - tooltipWidth;
      y = hole.y + hole.height / 2 - tooltipHeight / 2;
    }
    const tooltipX = clamp(x, margin, viewportWidth - tooltipWidth - margin);
    const tooltipY = clamp(y, margin, viewportHeight - tooltipHeight - margin);
    const horizontal = position === 'Top' || position === 'Bottom';
    const inset = pixels(styles, '--tooltip-radius') + pixels(styles, '--tooltip-arrow-size');

    setLayout({
      left: origin.left,
      top: origin.top,
      viewportWidth,
      viewportHeight,
      hole,
      holes: spotlightMode === 'grouped' ? [hole] : holes,
      tooltip: {
        x: tooltipX,
        y: tooltipY,
      },
      arrowOffset: tooltipArrowOffset(horizontal ? hole.x + hole.width / 2 : hole.y + hole.height / 2, horizontal ? tooltipX : tooltipY, horizontal ? tooltipWidth : tooltipHeight, inset),
    });
  }, [containerRef, mounted, open, position, targetRef, targetRefs, viewportBounded, spotlightMode]);

  React.useLayoutEffect(() => {
    updateLayout();
  }, [description, title, updateLayout]);

  React.useEffect(() => {
    if (!open || !mounted) return;
    const container = containerRef?.current ?? null;
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateLayout);
    targetRefs.forEach(ref => { if (ref.current) observer?.observe(ref.current); });
    if (container) observer?.observe(container);
    if (localTooltipRef.current) observer?.observe(localTooltipRef.current);
    window.addEventListener('resize', updateLayout);
    window.addEventListener('scroll', updateLayout, true);
    container?.addEventListener('scroll', updateLayout);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('scroll', updateLayout, true);
      container?.removeEventListener('scroll', updateLayout);
    };
  }, [containerRef, mounted, open, targetRefs, updateLayout]);

  React.useEffect(() => {
    if (!open || !mounted) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      localTooltipRef.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    }, 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...new Set([...targetRefs.flatMap(ref => focusableElements(ref.current)), ...focusableElements(localTooltipRef.current)])];
      if (!focusable.length) return;
      const current = focusable.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey
        ? (current <= 0 ? focusable.length - 1 : current - 1)
        : (current < 0 || current === focusable.length - 1 ? 0 : current + 1);
      event.preventDefault();
      focusable[next]?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      if (previousFocus?.isConnected && previousFocus !== document.body) previousFocus.focus({ preventScroll: true });
      else focusableElements(targetRef.current)[0]?.focus({ preventScroll: true });
    };
  }, [mounted, open, targetRef, targetRefs]);

  if (!open || !mounted || typeof document === 'undefined') return null;
  const container = containerRef?.current ?? null;
  const portalContainer = container ?? document.body;
  const overlayPosition = container && !viewportBounded ? 'absolute' : 'fixed';
  const outerPath = layout ? `M 0 0 H ${layout.viewportWidth} V ${layout.viewportHeight} H 0 Z` : '';
  const holePath = layout ? layout.holes.map(hole => roundedRectPath(hole.x, hole.y, hole.width, hole.height, hole.radius)).join(' ') : '';

  return createPortal(
    <div data-part="tooltip-spotlight" className={`${overlayPosition} inset-0 z-50 pointer-events-none`} style={viewportBounded && layout ? { left: layout.left, top: layout.top, width: layout.viewportWidth, height: layout.viewportHeight } : undefined}>
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" width={layout?.viewportWidth ?? '100%'} height={layout?.viewportHeight ?? '100%'}>
        {layout ? (
          <path
            data-part="tooltip-overlay-backdrop"
            d={`${outerPath} ${holePath}`}
            fill="var(--tooltip-overlay-bg)"
            fillRule="evenodd"
            className="pointer-events-auto"
            onClick={(event) => { event.preventDefault(); event.stopPropagation(); if (dismissOnBackdrop) onClose(); }}
          />
        ) : (
          <rect data-part="tooltip-overlay-backdrop" width="100%" height="100%" fill="var(--tooltip-overlay-bg)" className="pointer-events-auto" onClick={(event) => { event.preventDefault(); event.stopPropagation(); if (dismissOnBackdrop) onClose(); }} />
        )}
        {layout?.holes.map((hole, index) => (
          <rect
            key={index}
            data-part="tooltip-spotlight-outline"
            x={hole.x}
            y={hole.y}
            width={hole.width}
            height={hole.height}
            rx={hole.radius}
            fill="none"
            stroke="var(--tooltip-spotlight-border)"
            strokeWidth="var(--tooltip-spotlight-border-width)"
          />
        ))}
      </svg>

      <Tooltips
        {...tooltipProps}
        ref={setTooltipRef}
        title={title}
        description={description}
        position={position}
        arrowOffset={tooltipProps.arrowOffset ?? layout?.arrowOffset ?? 50}
        onClose={onClose}
        className={`!absolute z-10 pointer-events-auto ${className}`}
        style={{
          ...style,
          left: layout?.tooltip.x ?? 0,
          top: layout?.tooltip.y ?? 0,
          visibility: layout ? 'visible' : 'hidden',
        }}
      />

      <LibappStatusBar tone="light" className="absolute inset-x-0 top-0 z-20" />
      <LibappHomeIndicator tone="light" className="absolute inset-x-0 bottom-0 z-20" />
    </div>,
    portalContainer,
  );
});

TooltipsSpotlight.displayName = 'TooltipsSpotlight';
