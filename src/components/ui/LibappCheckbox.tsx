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
        className={`inline-flex items-start gap-3 select-none ${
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
          className={`flex items-center justify-center w-[24px] h-[24px] rounded-[4px] border shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-border-brand-default)] peer-focus-visible:ring-offset-1 ${
            checked
              ? 'bg-[var(--checkbox-bg-checked)] border-[var(--checkbox-bg-checked)] text-[var(--color-text-inverse)]'
              : isError
              ? 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-error)] border-[1.5px]'
              : 'bg-[var(--color-bg-surface)] border-[var(--checkbox-border-default)]'
          }`}
        >
          {checked && <Check className="w-4 h-4" strokeWidth={2.5} />}
        </span>

        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className={`text-[16px] leading-[22px] font-normal ${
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
