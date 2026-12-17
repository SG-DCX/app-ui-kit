import inventory from './sheet/inventory.json';

export type AppIconVariant = 'outline' | 'flattened' | 'compact' | 'compact-flattened';

export interface IconSheetEntry {
  id: string;
  name: string;
  variant: string;
  confirmed: boolean;
  brand: boolean;
  sizes: Record<string, string[]>;
  groups: { index: number; sourceId: string; width: number; height: number; file: string }[];
}

export const iconSheetEntries: IconSheetEntry[] = inventory;
const artwork = import.meta.glob('./sheet/{16,24,32,48,64}/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Only source-sized artwork is returned; no synthetic missing-size drawing. */
export function getSheetArtwork(name: string, variant: string, size: number) {
  const entry = iconSheetEntries.find(item => item.name === name && item.variant === variant);
  const path = entry?.sizes[String(size)]?.[0];
  if (!path) return undefined;
  const svg = artwork[`./sheet/${path}`];
  if (!svg) return undefined;
  return {
    body: svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''),
    viewBox: svg.match(/viewBox="([^"]+)"/)?.[1] ?? `0 0 ${size} ${size}`,
    sourceId: entry?.id,
  };
}