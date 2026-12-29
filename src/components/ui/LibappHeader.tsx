import React from 'react';
import { LibappStatusBar } from './LibappStatusBar';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappTabs } from './LibappTabs';
import sgSignature from '@/assets/logos/sg-signature.svg';

export type HeaderVariant = 'home-tabs' | 'search-actions' | 'logout-only' | 'back-only' | 'overlap' | 'surface' | 'preconnection' | 'preconnection-actions';

export interface LibappHeaderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: HeaderVariant;
  title?: string;
  tabs?: string[];
  activeTab?: string;
  /** Replie les actions de la Home ; la barre de statut et les rubriques restent visibles. */
  collapsed?: boolean;
  onTabChange?: (tab: string) => void;
  onBack?: () => void;
  onSearch?: () => void;
  onMore?: () => void;
  onContact?: () => void;
  onNotifications?: () => void;
  onLogout?: () => void;
  illustration?: React.ReactNode;
  /** preconnection-actions : logo de marque fourni, placé à gauche sans être redessiné. */
  logo?: React.ReactNode;
  /** preconnection-actions : ouvre les informations depuis le pictogramme info. */
  onInfo?: () => void;
  /** preconnection-actions : nombre de notifications non lues affiché sur la cloche. */
  notificationCount?: number;
  className?: string;
}

/** Zone de pictogramme du header : 24 × 24, espacée de 24 px, à 16 px du bord. */
const headerIconButtonClass =
  'libapp-focus-icon libapp-focus-inverse flex h-[var(--header-actions-height)] w-[var(--header-icon-size)] shrink-0 items-center justify-center text-[var(--header-brand-icon)] bg-transparent border-0 cursor-pointer ';

const surfaceIconButtonClass = headerIconButtonClass.replace('libapp-focus-inverse ', '').replace('text-[var(--header-brand-icon)]', 'text-[var(--header-surface-icon)]');

/** En-tête mobile, fixe en haut de l’écran par défaut (seul home-tabs se replie au scroll) ; surface, preconnection et preconnection-actions sont sur fond blanc. */
export const LibappHeader = React.forwardRef<HTMLElement, LibappHeaderProps>(({
  variant = 'search-actions',
  title = 'Titre',
  tabs = ['Comptes', 'Emprunter', 'Épargner', 'Assurer'],
  activeTab = 'Comptes',
  collapsed = false,
  onTabChange,
  onBack,
  onSearch,
  onMore,
  onContact,
  onNotifications,
  onLogout,
  illustration,
  logo,
  onInfo,
  notificationCount = 0,
  className = '',
  ...props
}, ref) => {
  if (variant === 'preconnection') {
    return (
      <header
        {...props}
        ref={ref}
        className={`sticky top-0 z-20 w-full max-w-[var(--header-width)] bg-[var(--header-surface-bg)] text-[var(--header-surface-text-default)] ${className}`}
      >
        <LibappStatusBar tone="dark" />
        <div className="flex justify-center">
          <img src={sgSignature} alt="SG — L’avenir c’est vous" width={136} height={29.02} fetchPriority="high" className="block" />
        </div>
      </header>
    );
  }
  if (variant === 'preconnection-actions') {
    return (
      <header
        {...props}
        ref={ref}
        className={`sticky top-0 z-20 w-full max-w-[var(--header-width)] bg-[var(--header-surface-bg)] text-[var(--header-surface-text-default)] ${className}`}
      >
        <LibappStatusBar tone="dark" />
        <div className="flex h-[var(--header-preconnection-row-height)] items-center justify-between gap-[var(--header-icon-gap)] px-[var(--header-icon-edge)]">
          <div data-part="logo" className="flex min-w-0 items-center">{logo}</div>
          <div className="flex shrink-0 items-center gap-[var(--header-icon-gap)]">
            <button type="button" onClick={onInfo} aria-label="Informations" className={surfaceIconButtonClass}>
              <AppIcon name="info" size={24} />
            </button>
            <button
              type="button"
              onClick={onNotifications}
              aria-label={notificationCount > 0 ? `Notifications, ${notificationCount} non lues` : 'Notifications'}
              className={`relative ${surfaceIconButtonClass}`}
            >
              <AppIcon name="bell" size={24} />
              {notificationCount > 0 && (
                <span
                  aria-hidden="true"
                  data-part="notification-badge"
                  className="absolute left-1/2 top-1/2 flex h-[var(--header-badge-size)] min-w-[var(--header-badge-size)] -translate-y-[calc(100%-var(--spacing-2))] items-center justify-center rounded-[var(--radius-pill)] bg-[var(--header-badge-bg)] px-[var(--header-badge-padding-x)] text-[length:var(--header-badge-font-size)] font-bold leading-[var(--line-height-12)] text-[var(--header-badge-text)]"
                >
                  {notificationCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    );
  }
  // `surface` : même mise en page que les pages internes, sur fond blanc (parcours, étapes).
  const isSurface = variant === 'surface';
  const iconButtonClass = isSurface ? surfaceIconButtonClass : headerIconButtonClass;

  return (
    <header
      {...props}
      ref={ref}
      data-variant={variant}
      className={`sticky top-0 z-20 w-full max-w-[var(--header-width)] ${isSurface ? 'bg-[var(--header-surface-bg)] text-[var(--header-surface-text-default)]' : 'bg-[var(--header-brand-bg)] text-[var(--header-brand-text-default)]'} ${
        variant === 'overlap' ? 'pb-[var(--header-overlap-padding-bottom)]' : ''
      } ${className}`}
    >
      <LibappStatusBar tone={isSurface ? 'dark' : 'light'} />

      {variant === 'home-tabs' && (
        <div className="flex flex-col">
          <div
            data-part="home-actions"
            aria-hidden={collapsed}
            inert={collapsed}
            className={`overflow-hidden transition-[height,opacity] duration-[var(--header-collapse-duration)] ease-[var(--header-collapse-easing)] motion-reduce:transition-none ${
              collapsed ? 'pointer-events-none h-0 opacity-0' : 'h-[var(--header-actions-height)] opacity-100'
            }`}
          >
            <div className="flex h-[var(--header-actions-height)] items-center justify-end gap-[var(--header-icon-gap)] px-[var(--header-icon-edge)]">
              <button
                type="button"
                onClick={onContact}
                aria-label="Contact"
                className={headerIconButtonClass}
              >
                <AppIcon name="phone-mail" size={24} />
              </button>
              <button
                type="button"
                onClick={onNotifications}
                aria-label="Notifications"
                className={headerIconButtonClass}
              >
                <AppIcon name="bell" size={24} />
              </button>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Déconnexion"
                className={headerIconButtonClass}
              >
                <AppIcon name="logout" size={24} />
              </button>
            </div>
          </div>

          <LibappTabs
            color="white"
            aria-label="Rubriques"
            className="mb-[var(--header-tabs-margin-bottom)]"
            tabs={tabs.map((t) => ({ id: t, label: t }))}
            activeTab={activeTab}
            onTabChange={(id) => onTabChange?.(id)}
          />
        </div>
      )}

      {variant !== 'home-tabs' && (
        <div className={`relative flex items-center justify-between px-[var(--header-icon-edge)] ${variant === 'logout-only' ? 'min-h-[var(--header-actions-height)]' : 'min-h-[var(--header-row-height)]'}`}>
          <div className="w-[var(--header-side-width)] flex items-center justify-start">
            {variant !== 'logout-only' && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Retour"
                className={iconButtonClass}
              >
                <AppIcon name="chevron-down" size={24} className="rotate-90" />
              </button>
            )}
          </div>

          <h1 className="flex-1 text-center text-[length:var(--font-size-16)] font-bold leading-[var(--line-height-20)] line-clamp-2 px-[var(--header-title-padding-x)]">
            {title}
          </h1>

          <div className="w-[var(--header-side-width)] flex items-center justify-end gap-[var(--header-icon-gap)]">
            {(variant === 'search-actions' || isSurface) && (
              <>
                {(!isSurface || onSearch) && <button
                  type="button"
                  onClick={onSearch}
                  aria-label="Rechercher"
                  className={iconButtonClass}
                >
                  <AppIcon name="search" size={24} />
                </button>}
                {(!isSurface || onMore) && <button
                  type="button"
                  onClick={onMore}
                  aria-label="Plus d'options"
                  className={iconButtonClass}
                >
                  <AppIcon name="more-vertical" size={24} />
                </button>}
              </>
            )}

            {variant === 'logout-only' && (
              <button
                type="button"
                onClick={onLogout}
                aria-label="Déconnexion"
                className={iconButtonClass}
              >
                <AppIcon name="logout" size={24} />
              </button>
            )}
          </div>
        </div>
      )}

      {variant === 'overlap' && (
        <div className="absolute left-1/2 bottom-[calc(-1*var(--header-overlap-padding-bottom))] -translate-x-1/2 size-[var(--header-overlap-size)] rounded-[var(--header-overlap-radius)] bg-[var(--header-brand-overlap-bg)] shadow-[var(--shadow-elevated)] flex items-center justify-center overflow-hidden p-[var(--header-overlap-padding)]">
          {illustration ?? (
            <div className="w-full h-full rounded-[var(--radius-pill)] bg-[var(--color-bg-brand-light)] flex items-center justify-center text-[var(--color-text-brand-default)] font-bold text-[length:var(--font-size-12)]">
              SG
            </div>
          )}
        </div>
      )}
    </header>
  );
});
LibappHeader.displayName = 'LibappHeader';
