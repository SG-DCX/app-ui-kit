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
          disabled ? 'cursor-not-allowed opacity-[var(--opacity-disabled)]' : 'cursor-pointer'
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
          className={`flex items-center justify-center size-[var(--checkbox-size)] rounded-[var(--checkbox-radius)] shrink-0 transition-colors libapp-focus-peer ${isError ? 'border-[length:var(--checkbox-border-width-error)]' : 'border-[length:var(--checkbox-border-width)]'} ${
            checked && isError
              ? 'bg-[var(--checkbox-bg-checked-error)] border-[var(--checkbox-bg-checked-error)] text-[var(--color-text-inverse)]'
              : checked
              ? 'bg-[var(--checkbox-bg-checked)] border-[var(--checkbox-bg-checked)] text-[var(--color-text-inverse)]'
              : isError
              ? 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-error)]'
              : 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-default)]'
          }`}
        >
          {checked && <Check className="size-[var(--size-icon-16)]" strokeWidth={2.5} />}
        </span>

        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className={`text-[length:var(--font-size-16)] leading-[var(--line-height-24)] font-[number:var(--font-weight-regular)] ${
            disabled
              ? 'text-[var(--color-text-disabled)]'
              : isError
              ? 'text-[var(--checkbox-error-text)]'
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
