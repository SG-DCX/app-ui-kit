import React from 'react';
import { AppIcon, type AppIconName } from '@/components/icons/AppIcon';
import { TabbarIcon, type TabbarIconName } from '@/components/icons/TabbarIcon';

const appIcon = (name: AppIconName) => {
  const Icon = ({ className }: { className?: string }) => <AppIcon name={name} className={className} />;
  return Icon;
};

const Phone = appIcon('phone');
const MoreHorizontal = appIcon('more-circle');

export type TabbarVariant = 'authenticated' | 'simulator';

export type TabId =
  | 'accueil'
  | 'virements'
  | 'cartes'
  | 'sobot'
  | 'menu'
  | 'contact'
  | 'autres';

export interface TabItemConfig {
  id: TabId;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  tabbarIcon?: TabbarIconName;
  badge?: number | boolean;
}

export interface LibappTabbarProps {
  variant?: TabbarVariant;
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
  badges?: Partial<Record<TabId, number | boolean>>;
  className?: string;
}

const AUTHENTICATED_TABS: Omit<TabItemConfig, 'badge'>[] = [
  { id: 'accueil', label: 'Accueil', tabbarIcon: 'home' },
  { id: 'virements', label: 'Virements', tabbarIcon: 'transfers' },
  { id: 'cartes', label: 'Cartes', tabbarIcon: 'cards' },
  { id: 'sobot', label: 'SG IA', tabbarIcon: 'sg-ia' },
  { id: 'menu', label: 'Menu', tabbarIcon: 'menu' },
];

const SIMULATOR_TABS: Omit<TabItemConfig, 'badge'>[] = [
  { id: 'accueil', label: 'Accueil', tabbarIcon: 'home' },
  { id: 'virements', label: 'Virements', tabbarIcon: 'transfers' },
  { id: 'cartes', label: 'Cartes', tabbarIcon: 'cards' },
  { id: 'contact', label: 'Contact', icon: Phone },
  { id: 'autres', label: 'Autres', icon: MoreHorizontal },
];

export const LibappTabbar: React.FC<LibappTabbarProps> = ({
  variant = 'authenticated',
  activeTab,
  onTabChange,
  badges = {},
  className = '',
}) => {
  const tabs = variant === 'simulator' ? SIMULATOR_TABS : AUTHENTICATED_TABS;

  return (
    <nav
      aria-label="Navigation principale"
      className={`w-full max-w-[390px] bg-[var(--tabbar-bg-default)] border-t border-[var(--tabbar-border-top)] shadow-[var(--tabbar-shadow)] pb-[env(safe-area-inset-bottom,16px)] ${className}`}
    >
      <ul className="grid grid-cols-5 h-[56px] m-0 p-0 list-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const badge = badges[tab.id];
          const IconComponent = tab.icon;
          const iconClassName = `w-6 h-6 transition-colors ${isActive ? 'text-[var(--tabbar-item-icon-active)]' : 'text-[var(--tabbar-item-icon-default)]'}`;

          return (
            <li key={tab.id} className="flex">
              <button
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex-1 flex flex-col items-center justify-center gap-1 bg-transparent border-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]"
              >
                <span className="relative flex items-center justify-center w-6 h-6">
                  {tab.tabbarIcon ? <TabbarIcon name={tab.tabbarIcon} selected={isActive} className={iconClassName} /> : IconComponent ? <IconComponent className={iconClassName} /> : null}
                  {badge !== undefined && badge !== false && (
                    <span
                      className={`absolute -top-1 -right-1.5 flex items-center justify-center rounded-full bg-[var(--tabbar-badge-bg)] text-[var(--tabbar-badge-text)] font-bold ${
                        typeof badge === 'number'
                          ? 'min-w-[16px] h-4 px-1 text-[10px] leading-none'
                          : 'w-2 h-2'
                      }`}
                    >
                      {typeof badge === 'number' ? (badge > 99 ? '99+' : badge) : null}
                    </span>
                  )}
                </span>

                <span
                  className={`text-[10px] leading-[12px] tracking-tight whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--tabbar-item-text-active)]'
                      : 'font-medium text-[var(--tabbar-item-text-default)]'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
