import React from 'react';
import { HeartHandshake, Wifi, Battery, Signal } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';
import preconnectionHeader from '@/assets/logos/header-preconnection.svg';

export type HeaderVariant = 'home-tabs' | 'search-actions' | 'logout-only' | 'overlap' | 'preconnection';

export interface LibappHeaderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: HeaderVariant;
  title?: string;
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onBack?: () => void;
  onSearch?: () => void;
  onMore?: () => void;
  onContact?: () => void;
  onNotifications?: () => void;
  onLogout?: () => void;
  illustration?: React.ReactNode;
  className?: string;
}

const StatusBarIOS: React.FC = () => (
  <div className="flex items-center justify-between px-5 pt-2.5 pb-1 text-[12px] font-semibold text-[var(--header-brand-text-default)] select-none">
    <span>09:41</span>
    <div className="flex items-center gap-1.5">
      <Signal className="w-3.5 h-3.5" />
      <Wifi className="w-3.5 h-3.5" />
      <Battery className="w-4 h-4" />
    </div>
  </div>
);

/** En-tête mobile ; preconnection conserve le dessin officiel de la jauge avant connexion. */
export const LibappHeader = React.forwardRef<HTMLElement, LibappHeaderProps>(({
  variant = 'search-actions',
  title = 'Titre',
  tabs = ['Comptes', 'Emprunter', 'Epargner', 'Assurer'],
  activeTab = 'Comptes',
  onTabChange,
  onBack,
  onSearch,
  onMore,
  onContact,
  onNotifications,
  onLogout,
  illustration,
  className = '',
  ...props
}, ref) => {
  if (variant === 'preconnection') {
    return (
      <header
        {...props}
        ref={ref}
        className={`relative w-full max-w-[var(--header-width)] bg-[var(--header-surface-bg)] text-[var(--header-surface-text-default)] ${className}`}
      >
        <img
          src={preconnectionHeader}
          alt="SG — L’avenir c’est vous"
          width={390}
          height={82.583252}
          fetchPriority="high"
          className="block w-full h-auto"
        />
      </header>
    );
  }
  return (
    <header
      {...props}
      ref={ref}
      className={`relative w-full max-w-[390px] bg-[var(--header-brand-bg)] text-[var(--header-brand-text-default)] ${
        variant === 'overlap' ? 'pb-7' : ''
      } ${className}`}
    >
      <StatusBarIOS />

      {variant === 'home-tabs' && (
        <div className="flex flex-col">
          <div className="flex items-center justify-end gap-3 px-4 h-11">
            <button
              type="button"
              onClick={onContact}
              aria-label="Contact"
              className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
            >
              <HeartHandshake className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onNotifications}
              aria-label="Notifications"
              className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
            >
              <AppIcon name="bell" className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Déconnexion"
              className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
            >
              <AppIcon name="logout" className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Rubriques" className="grid grid-cols-4 px-2 pt-1">
            {tabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onTabChange?.(tab)}
                  className={`relative pb-2.5 text-[13px] text-center bg-transparent border-0 cursor-pointer transition-opacity ${
                    isActive
                      ? 'font-bold text-[var(--header-brand-text-default)] opacity-100'
                      : 'font-medium text-[var(--header-brand-text-default)] opacity-85'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-[var(--header-brand-tab-indicator)] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {variant !== 'home-tabs' && (
        <div className="relative flex items-center justify-between px-3 h-12">
          <div className="w-16 flex items-center justify-start">
            {variant !== 'logout-only' && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Retour"
                className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
              >
                <AppIcon name="chevron-down" className="w-6 h-6 rotate-90" />
              </button>
            )}
          </div>

          <h1 className="flex-1 text-center text-[16px] font-bold leading-tight truncate px-2 text-[var(--header-brand-text-default)]">
            {title}
          </h1>

          <div className="w-16 flex items-center justify-end gap-1">
            {variant === 'search-actions' && (
              <>
                <button
                  type="button"
                  onClick={onSearch}
                  aria-label="Rechercher"
                  className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
                >
                  <AppIcon name="search" className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={onMore}
                  aria-label="Plus d'options"
                  className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
                >
                  <AppIcon name="more-vertical" className="w-5 h-5" />
                </button>
              </>
            )}

            {variant === 'logout-only' && (
              <button
                type="button"
                onClick={onLogout}
                aria-label="Déconnexion"
                className="p-1.5 text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer"
              >
                <AppIcon name="logout" className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}

      {variant === 'overlap' && (
        <div className="absolute left-1/2 -bottom-7 -translate-x-1/2 w-14 h-14 rounded-xl bg-[var(--header-brand-overlap-bg)] shadow-md flex items-center justify-center overflow-hidden p-1.5">
          {illustration ?? (
            <div className="w-full h-full rounded-full bg-[var(--color-bg-brand-light)] flex items-center justify-center text-[var(--color-text-brand-default)] font-bold text-xs">
              SG
            </div>
          )}
        </div>
      )}
    </header>
  );
});
LibappHeader.displayName = 'LibappHeader';
