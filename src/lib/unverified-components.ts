/** Composants dont la présence dans le Storybook officiel n'est pas confirmée. Retirer un nom une fois confirmé. */
export const UNVERIFIED_COMPONENTS = ["Input", "OptionCard", "AmountTile", "ProgressBar"] as const;
export type UnverifiedComponent = (typeof UNVERIFIED_COMPONENTS)[number];
export const isUnverified = (name: string): boolean =>
  (UNVERIFIED_COMPONENTS as readonly string[]).includes(name);
