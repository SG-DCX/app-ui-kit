import React from 'react';
import { X } from 'lucide-react';

export type TagType = 'Filled' | 'Stroke';
export type TagColor = 'Red' | 'Grey' | 'Default' | 'Light';

export interface TagProps {
  label: string;
  type?: TagType;
  color?: TagColor;
  showClose?: boolean;
  onClose?: () => void;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({
  label,
  type = 'Filled',
  color = 'Default',
  showClose = false,
  onClose,
  className = '',
}) => {
  const styleClasses = (() => {
    if (type === 'Stroke') {
      if (color === 'Red') {
        return 'bg-transparent border border-[var(--color-border-brand-default)] text-[var(--color-text-brand-default)]';
      }
      return 'bg-transparent border border-[var(--color-border-secondary)] text-[var(--color-text-secondary)]';
    }

    switch (color) {
      case 'Red':
        return 'bg-[var(--tag-red-bg)] text-[var(--tag-red-text)] border border-transparent';
      case 'Grey':
        return 'bg-[var(--tag-grey-bg)] text-[var(--tag-grey-text)] border border-transparent';
      case 'Light':
        return 'bg-[var(--tag-light-bg)] text-[var(--tag-light-text)] border border-transparent';
      case 'Default':
      default:
        return 'bg-[var(--tag-default-bg)] text-[var(--tag-default-text)] border border-transparent';
    }
  })();

  return (
    <span
      style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[14px] font-normal leading-none ${styleClasses} ${className}`}
    >
      <span>{label}</span>
      {showClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={`Supprimer ${label}`}
          className="inline-flex items-center justify-center p-0 bg-transparent border-0 text-current cursor-pointer hover:opacity-75"
        >
          <X className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      )}
    </span>
  );
};
