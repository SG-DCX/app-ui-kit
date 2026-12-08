import React from 'react';
import { Menu as MenuIcon } from 'lucide-react';
import { AppIcon, type AppIconName } from '@/components/icons/AppIcon';

const appIcon = (name: AppIconName) => {
  const Icon = ({ className }: { className?: string }) => <AppIcon name={name} className={className} />;
  return Icon;
};

const Home = appIcon('home');
const ArrowLeftRight = appIcon('arrows-left-right');
const CreditCard = appIcon('credit-card');
const MessageSquare = appIcon('chat');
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
  icon: React.ComponentType<{ className?: string }>;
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
  { id: 'accueil', label: 'Accueil', icon: Home },
  { id: 'virements', label: 'Virements', icon: ArrowLeftRight },
  { id: 'cartes', label: 'Cartes', icon: CreditCard },
  { id: 'sobot', label: 'SoBot', icon: MessageSquare },
  { id: 'menu', label: 'Menu', icon: MenuIcon },
];

const SIMULATOR_TABS: Omit<TabItemConfig, 'badge'>[] = [
  { id: 'accueil', label: 'Accueil', icon: Home },
  { id: 'virements', label: 'Virements', icon: ArrowLeftRight },
  { id: 'cartes', label: 'Cartes', icon: CreditCard },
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
      className={`w-full max-w-[390px] bg-[var(--tabbar-bg-default)] border-t border-[var(--tabbar-border-top)] shadow-[0_-2px_8px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom,16px)] ${className}`}
    >
      <ul className="grid grid-cols-5 h-[56px] m-0 p-0 list-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const badge = badges[tab.id];
          const IconComponent = tab.icon;

          return (
            <li key={tab.id} className="flex">
              <button
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex-1 flex flex-col items-center justify-center gap-1 bg-transparent border-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-brand-default)]"
              >
                <span className="relative flex items-center justify-center w-6 h-6">
                  <IconComponent
                    className={`w-6 h-6 transition-colors ${
                      isActive
                        ? 'text-[var(--tabbar-item-icon-active)]'
                        : 'text-[var(--tabbar-item-icon-default)]'
                    }`}
                  />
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
