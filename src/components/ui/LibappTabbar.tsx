import React from 'react';
import { AppIcon, type AppIconName } from '@/components/icons/AppIcon';
import { LibappHomeIndicator } from './LibappHomeIndicator';
import { TabbarIcon, type TabbarIconName } from '@/components/icons/TabbarIcon';

const appIcon = (name: AppIconName) => {
  const Icon = ({ className }: { className?: string }) => <AppIcon name={name} className={className} />;
  return Icon;
};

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
  /** Pastille simple (point rouge), jamais de chiffre ; lue « nouveauté » par le lecteur d'écran. */
  badge?: boolean;
}

export interface LibappTabbarProps {
  variant?: TabbarVariant;
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
  badges?: Partial<Record<TabId, boolean>>;
  /** Conversation SG IA refermée mais toujours ouverte : bulle « ••• » sur l'onglet SG IA. */
  assistantConversation?: boolean;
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
  { id: 'contact', label: 'Contact', tabbarIcon: 'contact' },
  { id: 'autres', label: 'Autres', icon: MoreHorizontal },
];

export const LibappTabbar: React.FC<LibappTabbarProps> = ({
  variant = 'authenticated',
  activeTab,
  onTabChange,
  badges = {},
  assistantConversation = false,
  className = '',
}) => {
  const tabs = variant === 'simulator' ? SIMULATOR_TABS : AUTHENTICATED_TABS;

  return (
    <nav
      aria-label="Navigation principale"
      className={`w-full max-w-[var(--layout-screen-width)] bg-[var(--tabbar-bg-default)] border-t-[length:var(--tabbar-border-width)] border-[var(--tabbar-border-top)] shadow-[var(--tabbar-shadow)] ${className}`}
    >
      <ul className="grid grid-cols-5 min-h-[var(--tabbar-row-height)] m-0 p-0 list-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const badge = badges[tab.id];
          const conversation = assistantConversation && tab.id === 'sobot';
          const IconComponent = tab.icon;
          const iconClassName = `size-[var(--tabbar-icon-size)] transition-colors ${isActive ? 'text-[var(--tabbar-item-icon-active)]' : 'text-[var(--tabbar-item-icon-default)]'}`;

          return (
            <li key={tab.id} className="flex">
              <button
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="libapp-focus-inset flex-1 flex flex-col items-center justify-start rounded-[var(--radius-8)] gap-[var(--tabbar-item-gap)] pt-[var(--tabbar-row-padding-top)] bg-transparent border-0 cursor-pointer "
              >
                <span className="relative flex items-center justify-center size-[var(--tabbar-icon-size)]">
                  {tab.tabbarIcon ? <TabbarIcon name={tab.tabbarIcon} selected={isActive} className={iconClassName} /> : IconComponent ? <IconComponent className={iconClassName} /> : null}
                  {conversation && (
                    <svg
                      data-badge="conversation"
                      aria-hidden="true"
                      viewBox="0 0 19 13"
                      className="absolute -top-[var(--spacing-2)] left-[var(--tabbar-conversation-offset-x)] h-[var(--tabbar-conversation-badge-height)] w-[var(--tabbar-conversation-badge-width)]"
                    >
                      <path d="M0 6.08C0 2.72211 2.72211 0 6.08 0H12.4449C16.0652 0 19 2.93481 19 6.55508C19 10.1145 16.1145 13 12.5551 13H0.6281C0.28121 13 0 12.7188 0 12.3719V6.08Z" fill="var(--tabbar-badge-bg)" />
                      <circle cx="5.5" cy="6.5" r="1.5" fill="var(--color-text-inverse)" />
                      <circle cx="9.5" cy="6.5" r="1.5" fill="var(--color-text-inverse)" />
                      <circle cx="13.5" cy="6.5" r="1.5" fill="var(--color-text-inverse)" />
                    </svg>
                  )}
                  {badge && !conversation && (
                    <span data-badge="dot" className="absolute -top-[var(--tabbar-badge-offset-y)] -right-[var(--tabbar-badge-offset-x)] h-[var(--tabbar-badge-size)] w-[var(--tabbar-badge-size)] rounded-[var(--radius-pill)] bg-[var(--tabbar-badge-bg)]" />
                  )}
                </span>

                <span
                  className={`text-[length:var(--tabbar-label-font-size)] leading-[var(--tabbar-label-line-height)] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--tabbar-item-text-active)]'
                      : 'font-[number:var(--font-weight-regular)] text-[var(--tabbar-item-text-default)]'
                  }`}
                >
                  {tab.label}
                  {conversation && <span className="sr-only">, conversation en cours</span>}
                  {badge && !conversation && <span className="sr-only">, nouveauté</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <LibappHomeIndicator />
    </nav>
  );
};
