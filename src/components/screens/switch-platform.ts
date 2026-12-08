export type SwitchPlatform = 'ios' | 'android';

/** Desktop mockups use the kit's iOS reference frame. */
export function detectSwitchPlatform(userAgent: string): SwitchPlatform {
  return /Android/i.test(userAgent) ? 'android' : 'ios';
}