import React from 'react';

/**
 * Variante : `neutral` (en production : bord à bord, texte et trait foncés),
 * `black` (prochaine : fond clair, trait rouge) ou `white` (fond rouge/sombre, trait blanc).
 */
export type TabsColor = 'white' | 'black' | 'neutral';

const textClasses: Record<TabsColor, string> = {
  white: 'text-[var(--tabs-white-text-default)]',
  black: 'text-[var(--tabs-black-text-default)]',
  neutral: 'text-[var(--tabs-neutral-text-default)] font-[family-name:var(--font-heading)]',
};
const indicatorClasses: Record<TabsColor, string> = {
  white: 'h-[var(--tabs-indicator-height)] rounded-[var(--radius-pill)] bg-[var(--tabs-white-indicator-active)]',
  black: 'h-[var(--tabs-indicator-height)] rounded-[var(--radius-pill)] bg-[var(--tabs-black-indicator-active)]',
  neutral: 'h-[var(--tabs-neutral-indicator-height)] bg-[var(--tabs-neutral-indicator-active)]',
};

export interface TabOption {
  id: string;
  label: string;
}

export interface LibappTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Variante, `black` par défaut ; `neutral` est la version en production. */
  color?: TabsColor;
  /** 2 à 4 rubriques ; l'espace est partagé à parts égales. */
  tabs: TabOption[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

/** Onglets pleine largeur, marges de 16 px, rubriques réparties automatiquement (4 max). */
export const LibappTabs = React.forwardRef<HTMLDivElement, LibappTabsProps>(
  ({ color = 'black', tabs, activeTab, onTabChange, className = '', ...rest }, ref) => {
    const isNeutral = color === 'neutral';
    if (import.meta.env.DEV && tabs.length > 4) {
      console.warn('LibappTabs : 4 rubriques maximum.');
    }
    return (
      <div
        ref={ref}
        role="tablist"
        className={`flex w-full items-stretch ${isNeutral ? 'min-h-[var(--tabs-neutral-height)]' : 'min-h-[var(--tabs-height)] gap-[var(--tabs-gap)] px-[var(--tabs-padding-x)]'} ${className}`}
        {...rest}
      >
        {tabs.slice(0, 4).map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`libapp-focus-inset ${color === 'white' ? 'libapp-focus-inverse ' : ''}relative flex min-w-0 flex-1 basis-0 rounded-[var(--radius-8)] items-center justify-center whitespace-nowrap border-0 bg-transparent text-[length:var(--font-size-16)] leading-[var(--line-height-24)] ${textClasses[color]} ${isActive ? (isNeutral ? 'font-medium' : 'font-semibold') : 'font-[number:var(--font-weight-regular)]'}`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  data-testid="tabs-indicator"
                  className={`absolute inset-x-0 bottom-0 ${indicatorClasses[color]}`}
                />
              )}
            </button>
          );
        })}
      </div>
    );
  },
);
LibappTabs.displayName = 'LibappTabs';
