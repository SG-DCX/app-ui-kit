import { forwardRef, type SVGProps } from 'react';
import { getAvenirArtwork, type AvenirIconName } from './avenir-icons';

export interface AvenirIconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'width' | 'height' | 'viewBox'> {
  name: AvenirIconName;
  size?: 32;
  label?: string;
}

/** Avenir reference artwork, extracted or reconstructed; never official App artwork. Provenance belongs in the icon gallery. */
export const AvenirIcon = forwardRef<SVGSVGElement, AvenirIconProps>(function AvenirIcon({ name, size = 32, label, className, ...props }, ref) {
  const body = getAvenirArtwork(name);
  if (!body) return null;
  return <svg ref={ref} width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label} {...props} dangerouslySetInnerHTML={{ __html: body }} />;
});