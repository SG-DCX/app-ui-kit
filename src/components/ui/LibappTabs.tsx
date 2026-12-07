import React from 'react';

export type TabsType = 'HomePage' | 'Détails de compte';
export type TabsColor = 'white' | 'black';

export interface TabOption {
  id: string;
  label: string;
}

export interface LibappTabsProps {
  type?: TabsType;
  color?: TabsColor;
  tabs?: TabOption[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

const DEFAULT_HOMEPAGE_TABS: TabOption[] = [
  { id: 'comptes', label: 'Comptes' },
  { id: 'emprunter', label: 'Emprunter' },
  { id: 'epargner', label: 'Epargner' },
  { id: 'assurer', label: 'Assurer' },
];

const DEFAULT_ACCOUNT_TABS: TabOption[] = [
  { id: 'indicatif', label: 'Solde indicatif' },
  { id: 'avenir', label: 'Solde à venir' },
];

export const LibappTabs: React.FC<LibappTabsProps> = ({
  type = 'HomePage',
  color,
  tabs,
  activeTab,
  onTabChange,
  className = '',
}) => {
  const resolvedColor: TabsColor =
    color ?? (type === 'HomePage' ? 'white' : 'black');

  const resolvedTabs: TabOption[] =
    tabs ??
    (type === 'HomePage' ? DEFAULT_HOMEPAGE_TABS : DEFAULT_ACCOUNT_TABS);

  const isHomePage = type === 'HomePage';
  const isWhite = resolvedColor === 'white';

  return (
    <div
      role="tablist"
      aria-label={type}
      className={`flex items-center justify-between w-full ${
        isHomePage
          ? 'max-w-[390px] h-[40px] px-[18px]'
          : 'max-w-[375px] h-[42px] px-[16px]'
      } ${className}`}
    >
      {resolvedTabs.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex items-center justify-center bg-transparent border-0 cursor-pointer whitespace-nowrap text-[16px] leading-none transition-opacity focus:outline-none ${
              isHomePage ? 'w-[77px] h-[40px]' : 'w-[172px] h-[42px]'
            } ${
              isWhite
                ? 'text-[var(--tabs-white-text-default)]'
                : 'text-[var(--tabs-black-text-default)]'
            } ${
              isActive
                ? 'font-semibold opacity-100'
                : 'font-normal opacity-80 hover:opacity-100'
            }`}
          >
            <span>{tab.label}</span>

            {isActive && (
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full ${
                  isWhite
                    ? 'bg-[var(--tabs-white-indicator-active)]'
                    : 'bg-[var(--tabs-black-indicator-active)]'
                }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
