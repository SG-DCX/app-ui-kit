import { COMPONENT_STATUS } from "./component-status";

/** Composants dont la présence dans le Storybook officiel n'est pas confirmée. */
export const UNVERIFIED_COMPONENTS = Object.entries(COMPONENT_STATUS)
  .filter(([, s]) => s === "to-verify")
  .map(([k]) => k);
export const isUnverified = (name: string): boolean => UNVERIFIED_COMPONENTS.includes(name);
