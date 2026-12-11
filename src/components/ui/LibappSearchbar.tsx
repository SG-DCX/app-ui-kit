import React, { useRef, useId } from 'react';
import { X } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';

export type SearchbarState = 'default' | 'error' | 'disabled';
export type SearchbarContext = 'standalone' | 'header';

export interface LibappSearchbarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  label?: string;
  required?: boolean;
  errorMessage?: string;
  state?: SearchbarState;
  context?: SearchbarContext;
  className?: string;
}

export const LibappSearchbar: React.FC<LibappSearchbarProps> = ({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Rechercher une opération',
  label,
  required = false,
  errorMessage,
  state = 'default',
  context = 'standalone',
  className = '',
}) => {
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
    if (context === 'header' && !isError) return 'border-transparent';
    if (isDisabled) return 'border-[var(--color-border-disabled)]';
    if (isError) return 'border-[var(--searchbar-border-error)] border-[1.5px]';
    return 'border-[var(--searchbar-border-default)] focus-within:border-[var(--searchbar-border-active)] focus-within:border-[1.5px]';
  })();

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {context === 'standalone' && label && (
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
      )}

      <form
        onSubmit={handleFormSubmit}
        className={`flex items-center w-full h-[44px] pl-4 pr-1 rounded-[9999px] border transition-colors ${
          isDisabled
            ? 'bg-[var(--searchbar-bg-disabled)]'
            : 'bg-[var(--searchbar-bg-default)]'
        } ${borderClasses}`}
      >
        <input
          ref={inputRef}
          id={fieldId}
          aria-describedby={isError && errorMessage ? errorId : undefined}
          type="search"
          value={value}
          disabled={isDisabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={label || placeholder}
          aria-invalid={isError}
          className="flex-1 min-w-0 bg-transparent border-0 text-[14px] text-[var(--searchbar-text-default)] placeholder:text-[var(--searchbar-text-placeholder)] caret-[var(--searchbar-caret-color)] focus:outline-none disabled:text-[var(--color-text-disabled)] [&::-webkit-search-cancel-button]:hidden"
        />

        {value.length > 0 && !isDisabled && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Effacer la recherche"
            className="flex items-center justify-center w-6 h-6 mr-1.5 rounded-full border border-[var(--color-border-tertiary)] bg-transparent text-[var(--searchbar-clear-icon)] cursor-pointer shrink-0 hover:bg-[var(--color-bg-default)]"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        )}

        <button
          type="submit"
          disabled={isDisabled}
          aria-label="Lancer la recherche"
          className={`flex items-center justify-center w-9 h-9 rounded-full border-0 shrink-0 transition-opacity ${
            isDisabled
              ? 'bg-[var(--searchbar-action-bg-disabled)] cursor-not-allowed'
              : 'bg-[var(--searchbar-action-bg-default)] cursor-pointer hover:opacity-90'
          }`}
        >
          <AppIcon name="search" className="w-4 h-4 text-[var(--searchbar-action-icon)]" />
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
};
