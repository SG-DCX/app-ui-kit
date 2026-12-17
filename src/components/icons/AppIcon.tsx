import { forwardRef, useId, type SVGProps } from "react";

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

const raw = import.meta.glob("./svg/{16,24,32,48,64}/*.svg", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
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
  "backspace",
  "banxup",
  "bell",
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
  "shield",
  "shopping-cart",
  "signature",
  "sync",
  "transfer-euro",
  "user",
  "user-add",
  "users",
  "wallet",
  "wallet-add",
  "wero",
] as const;
export type AppIconName = (typeof appIconNames)[number];

export interface AppIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: AppIconName;
  size?: AppIconSize;
  label?: string;
}

/** Pictogramme officiel de la planche « icones_app.pdf ». */
export const AppIcon = forwardRef<SVGSVGElement, AppIconProps>(function AppIcon({ name, size = 24, label, className, ...props }, ref) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const artwork = (sources[size]?.[name] ?? "")
    .replace(/id="([^"]+)"/g, (_, sourceId: string) => `id="${id}-${sourceId}"`)
    .replace(/url\(#([^)]+)\)/g, (_, sourceId: string) => `url(#${id}-${sourceId})`);
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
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
