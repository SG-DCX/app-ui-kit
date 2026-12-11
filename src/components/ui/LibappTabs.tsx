import React from 'react';

/** Variante de couleur : `black` (fond clair, trait rouge) ou `white` (fond rouge/sombre, trait blanc). */
export type TabsColor = 'white' | 'black';

export interface TabOption {
  id: string;
  label: string;
}

export interface LibappTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Variante de couleur, `black` par défaut. */
  color?: TabsColor;
  /** 2 à 4 rubriques ; l'espace est partagé à parts égales. */
  tabs: TabOption[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

/** Onglets pleine largeur, marges de 16 px, rubriques réparties automatiquement (4 max). */
export const LibappTabs = React.forwardRef<HTMLDivElement, LibappTabsProps>(
  ({ color = 'black', tabs, activeTab, onTabChange, className = '', ...rest }, ref) => {
    const isWhite = color === 'white';
    if (import.meta.env.DEV && tabs.length > 4) {
      console.warn('LibappTabs : 4 rubriques maximum.');
    }
    return (
      <div
        ref={ref}
        role="tablist"
        className={`flex h-[42px] w-full items-stretch gap-[var(--tabs-gap)] px-4 ${className}`}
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
              className={`relative flex min-w-0 flex-1 basis-0 items-center justify-center whitespace-nowrap border-0 bg-transparent text-[16px] leading-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                isWhite ? 'text-[var(--tabs-white-text-default)]' : 'text-[var(--tabs-black-text-default)]'
              } ${isActive ? 'font-semibold' : 'font-normal'}`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  data-testid="tabs-indicator"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                    isWhite ? 'bg-[var(--tabs-white-indicator-active)]' : 'bg-[var(--tabs-black-indicator-active)]'
                  }`}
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
