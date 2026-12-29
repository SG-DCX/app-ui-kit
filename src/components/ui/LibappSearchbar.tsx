import React, { useRef, useId } from 'react';
import { X } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappFieldInfo } from './LibappFieldInfo';

export type SearchbarState = 'default' | 'error' | 'disabled';
export type SearchbarContext = 'standalone' | 'header';

export interface LibappSearchbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onSubmit'> {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  label?: string;
  infoText?: string;
  required?: boolean;
  errorMessage?: string;
  state?: SearchbarState;
  context?: SearchbarContext;
  className?: string;
}

export const LibappSearchbar = React.forwardRef<HTMLDivElement, LibappSearchbarProps>(({ 
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Rechercher une opération',
  label,
  infoText,
  required = false,
  errorMessage,
  state = 'default',
  context = 'standalone',
  className = '',
  ...props
}, ref) => {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const isDisabled = state === 'disabled';
  const isError = state === 'error';

  const handleClear = () => {
    onChange('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDisabled) {
      onSubmit?.(value);
    }
  };

  const borderClasses = (() => {
    if (context === 'header' && !isError) return 'border-[length:var(--searchbar-border-width)] border-transparent';
    if (isDisabled) return 'border-[length:var(--searchbar-border-width)] border-[var(--color-border-disabled)]';
    if (isError) return 'border-[var(--searchbar-border-error)] border-[length:var(--searchbar-border-width-active)]';
    return 'border-[length:var(--searchbar-border-width)] border-[var(--searchbar-border-default)] focus-within:border-[var(--searchbar-border-active)] focus-within:border-[length:var(--searchbar-border-width-active)]';
  })();

  return (
    <div {...props} ref={ref} className={`flex flex-col gap-[var(--searchbar-gap)] w-full ${className}`}>
      {context === 'standalone' && label && (
        <div className="flex items-center gap-[var(--searchbar-gap)]">
        <label
          htmlFor={fieldId}
          className="text-[var(--input-label-text)]"
          style={{
            fontSize: 'var(--input-label-font-size)',
            fontWeight: 'var(--input-label-font-weight)',
          }}
        >
          {label}
          {required && (
            <span className="text-[var(--color-text-brand-default)] ml-0.5">*</span>
          )}
        </label>
        {infoText && <LibappFieldInfo label={label}>{infoText}</LibappFieldInfo>}
        </div>
      )}
      {context === 'standalone' && label && infoText && <span id={`${fieldId}-info`} className="sr-only">{infoText}</span>}

      <form
        onSubmit={handleFormSubmit}
        className={`flex min-h-[var(--searchbar-height)] w-full items-center gap-[var(--searchbar-action-gap)] rounded-[var(--searchbar-radius)] pl-[var(--searchbar-padding-left)] pr-[var(--searchbar-action-inset)] transition-colors ${
          isDisabled
            ? 'bg-[var(--searchbar-bg-disabled)]'
            : 'bg-[var(--searchbar-bg-default)]'
        } ${borderClasses}`}
      >
        <input
          ref={inputRef}
          id={fieldId}
          aria-describedby={[context === 'standalone' && label && infoText ? `${fieldId}-info` : '', isError && errorMessage ? errorId : ''].filter(Boolean).join(' ') || undefined}
          type="search"
          value={value}
          disabled={isDisabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={label || placeholder}
          aria-invalid={isError}
          className="flex-1 min-w-0 bg-transparent border-0 text-[length:var(--font-size-14)] text-[var(--searchbar-text-default)] placeholder:text-[var(--searchbar-text-placeholder)] caret-[var(--searchbar-caret-color)] focus:outline-none disabled:text-[var(--color-text-disabled)] [&::-webkit-search-cancel-button]:hidden"
        />

        {value.length > 0 && !isDisabled && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Effacer la recherche"
            className="libapp-focus flex h-[var(--searchbar-action-size)] w-[var(--searchbar-action-size)] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border-0 bg-[var(--searchbar-clear-bg)] text-[var(--searchbar-clear-icon)] "
          >
            <X className="h-[var(--searchbar-clear-icon-size)] w-[var(--searchbar-clear-icon-size)]" strokeWidth={2} />
          </button>
        )}

        <button
          type="submit"
          disabled={isDisabled}
          aria-label="Lancer la recherche"
          className={`libapp-focus flex h-[var(--searchbar-action-size)] w-[var(--searchbar-action-size)] shrink-0 items-center justify-center rounded-[var(--radius-pill)] border-0 transition-opacity ${
            isDisabled
              ? 'bg-[var(--searchbar-action-bg-disabled)] cursor-not-allowed'
              : 'bg-[var(--searchbar-action-bg-default)] cursor-pointer hover:opacity-[var(--opacity-hover)]'
          }`}
        >
          <AppIcon name="search" className="h-[var(--searchbar-clear-icon-size)] w-[var(--searchbar-clear-icon-size)] text-[var(--searchbar-action-icon)]" />
        </button>
      </form>

      {isError && errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="libapp-field-error"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
});
LibappSearchbar.displayName = 'LibappSearchbar';
