/** Statut des composants et versions du kit vis-à-vis du Storybook officiel. */
export type ComponentStatus = "current" | "to-verify" | "next";

export const STATUS_LABELS: Record<ComponentStatus, string> = {
  current: "Actuel",
  "to-verify": "À vérifier",
  next: "Prochain",
};

/** Entrées hors « current » : nom de composant, ou `Composant:version` pour une version précise. */
export const COMPONENT_STATUS: Record<string, Exclude<ComponentStatus, "current">> = {
  Input: "to-verify",
  OptionCard: "to-verify",
  AmountTile: "to-verify",
  ReviveHome: "next",
  Revive: "next",
  ReviveHomeOffers: "next",
  Tooltips: "next",
  Secretcode: "next",
  "Tabs:black": "next",
};

export const statusOf = (key: string): ComponentStatus => COMPONENT_STATUS[key] ?? "current";

/** Statuts présents dans une section : le composant lui-même plus ses versions. */
export const sectionStatuses = (name: string): ComponentStatus[] => {
  const set = new Set<ComponentStatus>([statusOf(name)]);
  for (const [k, v] of Object.entries(COMPONENT_STATUS)) if (k.startsWith(`${name}:`)) set.add(v);
  return [...set];
};
