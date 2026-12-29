import React, { useId } from 'react';
import { Check } from 'lucide-react';

export interface LibappCheckboxProps {
  id?: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  errorMessage?: string;
  className?: string;
}

export const LibappCheckbox: React.FC<LibappCheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  disabled = false,
  errorMessage,
  className = '',
}) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const isError = Boolean(errorMessage);

  return (
    <div className={`flex flex-col gap-[var(--checkbox-message-gap)] ${className}`}>
      <label
        htmlFor={fieldId}
        className={`inline-flex items-start gap-[var(--checkbox-gap)] select-none ${
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
        }`}
      >
        <input
          id={fieldId}
          aria-describedby={isError ? errorId : undefined}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={isError}
          className="sr-only peer"
        />
        <span
          aria-hidden="true"
          className={`flex items-center justify-center size-[var(--checkbox-size)] rounded-[var(--checkbox-radius)] shrink-0 transition-colors peer-focus-visible:outline-[length:var(--focus-ring-width)] peer-focus-visible:outline-offset-[var(--checkbox-focus-offset)] peer-focus-visible:outline-[var(--color-border-brand-default)] ${isError && !checked ? 'border-[length:var(--checkbox-border-width-error)]' : 'border-[length:var(--checkbox-border-width)]'} ${
            checked
              ? 'bg-[var(--checkbox-bg-checked)] border-[var(--checkbox-bg-checked)] text-[var(--color-text-inverse)]'
              : isError
              ? 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-error)]'
              : 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-default)]'
          }`}
        >
          {checked && <Check className="w-4 h-4" strokeWidth={2.5} />}
        </span>

        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className={`text-[length:var(--font-size-16)] leading-[var(--line-height-22)] font-normal ${
            disabled
              ? 'text-[var(--color-text-disabled)]'
              : 'text-[var(--checkbox-label-text)]'
          }`}
        >
          {label}
        </span>
      </label>

      {isError && (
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
