import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

export interface LibappStatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `light` : texte blanc (fond rouge/sombre) ; `dark` : texte foncé (fond clair). */
  tone?: 'light' | 'dark';
}

/** Barre de statut iOS illustrative (54 px). Jamais une lecture de l'état réel du téléphone. */
export const LibappStatusBar = React.forwardRef<HTMLDivElement, LibappStatusBarProps>(
  ({ tone = 'light', className = '', ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      data-system="statusbar"
      className={`flex h-[var(--statusbar-height)] items-center justify-between px-[var(--statusbar-padding-x)] pt-[var(--statusbar-padding-top)] text-[length:var(--statusbar-font-size)] font-semibold leading-[var(--line-height-20)] select-none ${
        tone === 'light' ? 'text-[var(--statusbar-text-light)]' : 'text-[var(--statusbar-text-dark)]'
      } ${className}`}
    >
      <span className="w-[var(--statusbar-time-width)] text-center">09:41</span>
      <span className="flex items-center gap-[var(--statusbar-icon-gap)]">
        <Signal className="h-[var(--statusbar-icon-height)] w-[var(--statusbar-signal-width)]" strokeWidth={2.4} />
        <Wifi className="h-[var(--statusbar-icon-height)] w-[var(--statusbar-wifi-width)]" strokeWidth={2.4} />
        <BatteryFull className="h-[var(--statusbar-icon-height)] w-[var(--statusbar-battery-width)]" strokeWidth={1.8} />
      </span>
    </div>
  ),
);
LibappStatusBar.displayName = 'LibappStatusBar';
