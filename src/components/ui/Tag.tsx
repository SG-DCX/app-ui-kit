import React from 'react';

/** Seuls tags natifs de l'app : `highlight` (prune, ex. « Découvrir ») et `neutral` (gris, ex. « Débit différé »). */
export type TagVariant = 'highlight' | 'neutral';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  label: string;
  variant?: TagVariant;
}

const variantClasses: Record<TagVariant, string> = {
  highlight: 'bg-[var(--tag-highlight-bg)] text-[var(--tag-highlight-text)] font-[number:var(--font-weight-regular)]',
  neutral: 'bg-[var(--tag-neutral-bg)] text-[var(--tag-neutral-text)] font-[number:var(--font-weight-regular)]',
};

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ label, variant = 'neutral', className = '', style, ...rest }, ref) => (
    <span
      ref={ref}
      {...rest}
      style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)', ...style }}
      className={`inline-flex items-center whitespace-nowrap rounded-[var(--tag-radius)] px-[var(--tag-padding-x)] py-[var(--tag-padding-y)] text-[length:var(--tag-font-size)] leading-[var(--tag-line-height)] ${variantClasses[variant]} ${className}`}
    >
      {label}
    </span>
  ),
);
Tag.displayName = 'Tag';
