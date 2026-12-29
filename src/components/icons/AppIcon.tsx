import { forwardRef, useId, type SVGProps } from "react";
import { getSheetArtwork, type AppIconVariant } from './icon-sheet';

/** 5 tailles officielles DCX : marge intérieure et épaisseur de trait par taille. */
export const APP_ICON_SIZES = [16, 24, 32, 48, 64] as const;
export type AppIconSize = (typeof APP_ICON_SIZES)[number];
export const APP_ICON_SPEC: Record<AppIconSize, { padding: number; stroke: number }> = {
  16: { padding: 1, stroke: 1.2 },
  24: { padding: 1.5, stroke: 1.5 },
  32: { padding: 2, stroke: 1.8 },
  48: { padding: 3, stroke: 2.1 },
  64: { padding: 4, stroke: 2.4 },
};

const raw = import.meta.glob("./{svg,supplied}/{16,24,32,48,64}/*.svg", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const sources: Record<number, Record<string, string>> = {};
for (const [path, svg] of Object.entries(raw)) {
  const m = path.match(/\/(\d+)\/([^/]+)\.svg$/);
  if (!m) continue;
  const size = m[1];
  const name = m[2];
  if (!size || !name) continue;
  (sources[Number(size)] ??= {})[name] = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

export const appIconNames = [
  "account-sync",
  "arrows-left-right",
  "arrow-down",
  "arrow-up",
  "backspace",
  "banxup",
  "bell",
  "bell-alternate",
  "calendar",
  "calendar-check",
  "car",
  "car-electric",
  "carbo",
  "carbo-tree",
  "cash-stack-euro",
  "chat",
  "check-circle",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "clock",
  "close",
  "coins-trend",
  "credit-card",
  "donut-chart",
  "download",
  "edit",
  "edit-note",
  "euro-circle",
  "external-link",
  "eye",
  "eye-off",
  "file",
  "file-euro",
  "file-euro-text",
  "file-rib",
  "fingerprint",
  "folder",
  "gift",
  "globe-cursor",
  "hand-check",
  "hand-money-bag",
  "hand-wave",
  "hands-euro",
  "home",
  "home-eco",
  "home-euro",
  "home-settings",
  "info",
  "logout",
  "money-bag-euro",
  "money-bag-pel",
  "more-circle",
  "more-vertical",
  "payment-schedule",
  "phone",
  "phone-export",
  "phone-mail",
  "piggy-bank",
  "piggy-bank-coin",
  "plus",
  "qr-code",
  "qr-code-scan",
  "roadblock",
  "rocket",
  "search",
  "selection-add",
  "send",
  "send-double",
  "settings",
  "sg-ia",
  "shield",
  "shopping-cart",
  "signature",
  "sync",
  "transfer-euro",
  "user",
  "user-add",
  "users",
  "users-add",
  "wallet",
  "wallet-add",
  "wero",
] as const;
export type AppIconName = (typeof appIconNames)[number];

/** Chevrons 16 px : tracé fourni pour les tuiles (droit) et son symétrique exact (gauche), à la place de la planche. */
export function isSuppliedTileChevron(name: AppIconName, size: AppIconSize, variant: AppIconVariant = 'outline') {
  return (name === 'chevron-right' || name === 'chevron-left') && size === 16 && (variant === 'outline' || variant === 'compact');
}

function getSuppliedTileChevron(name: AppIconName, size: AppIconSize, variant: AppIconVariant) {
  return isSuppliedTileChevron(name, size, variant) ? sources[16]?.[name] : undefined;
}

export function isAppIconAvailable(name: AppIconName, size: AppIconSize, variant: AppIconVariant = 'outline') {
  return Boolean(getSuppliedTileChevron(name, size, variant) || getSheetArtwork(name, variant, size) || (variant === 'outline' && sources[size]?.[name]));
}

export interface AppIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: AppIconName;
  size?: AppIconSize;
  label?: string;
  /** Original filaire par défaut ; flattened conserve le tracé vectorisé fourni. */
  variant?: AppIconVariant;
}

/** Pictogramme officiel de la planche « icones_app.pdf ». */
export const AppIcon = forwardRef<SVGSVGElement, AppIconProps>(function AppIcon({ name, size = 24, variant = 'outline', label, className, ...props }, ref) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const supplied = getSuppliedTileChevron(name, size, variant);
  const sheet = getSheetArtwork(name, variant, size);
  const legacy = variant === 'outline' ? sources[size]?.[name] : undefined;
  if (!supplied && !sheet && !legacy) return null;
  const artwork = (supplied ?? sheet?.body ?? legacy ?? "")
    .replace(/id="([^"]+)"/g, (_, sourceId: string) => `id="${id}-${sourceId}"`)
    .replace(/url\(#([^)]+)\)/g, (_, sourceId: string) => `url(#${id}-${sourceId})`);
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={supplied ? '0 0 16 16' : sheet?.viewBox ?? `0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: artwork }}
      {...props}
    />
  );
});
