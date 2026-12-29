import React, { useId, useState } from 'react';
import { Minus } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappFieldInfo } from './LibappFieldInfo';

export type InputStyle =
  | 'Field'
  | 'Search'
  | 'Quantity'
  | 'Password'
  | 'Inputs transfert'
  | 'Inputs price'
  | 'Inputs Action';

export type InputState =
  | 'Default'
  | 'Disabled'
  | 'Filled'
  | 'Focus'
  | 'Hover'
  | 'Error'
  | 'Helper'
  | 'ReadOnly'
  | 'Valid'
  | 'Textarea'
  | 'Show';

export interface LibappInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label: string;
  /** Keep the associated label accessible when the screen already displays a heading. */
  labelPresentation?: 'visible' | 'hidden';
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  inputStyle?: InputStyle;
  state?: InputState;
  currency?: string;
  showCurrency?: boolean;
  prefix?: string;
  helperText?: string;
  errorMessage?: string;
  maxLength?: number;
  onSearchAction?: () => void;
  onInfoClick?: () => void;
  infoText?: string;
  className?: string;
}

export const LibappInput = React.forwardRef<HTMLDivElement, LibappInputProps>(({ 
  label,
  labelPresentation = 'visible',
  inputMode,
  autoComplete,
  value,
  onChange,
  placeholder = 'Placeholder',
  inputStyle = 'Field',
  state = 'Default',
  currency = '€',
  showCurrency = false,
  prefix,
  helperText,
  errorMessage,
  maxLength = 100,
  onSearchAction,
  onInfoClick,
  infoText,
  className = '',
  ...props
}, ref) => {
  const fieldId = useId();
  const describedBy = [infoText ? `${fieldId}-info` : '', helperText && state !== 'Error' ? `${fieldId}-help` : '', state === 'Error' && errorMessage ? `${fieldId}-error` : ''].filter(Boolean).join(' ') || undefined;
  const [passwordVisible, setPasswordVisible] = useState(state === 'Show');
  const isDisabled = state === 'Disabled';
  const isReadOnly = state === 'ReadOnly';
  const isError = state === 'Error';
  const isTransfer = inputStyle === 'Inputs transfert';
  const isPrice = inputStyle === 'Inputs price';
  const isQuantity = inputStyle === 'Quantity';
  const isPassword = inputStyle === 'Password';
  const isSearch = inputStyle === 'Search' || inputStyle === 'Inputs Action';
  const isTextarea = state === 'Textarea';

  const handleStep = (delta: number) => {
    if (isDisabled || isReadOnly) return;
    const current = parseInt(value || '0', 10) || 0;
    onChange(String(Math.max(0, current + delta)));
  };

  return (
    <div {...props} ref={ref} className={`flex flex-col gap-[var(--input-gap)] w-full ${className}`}>
      {/* Atoms/Label */}
      <div className={labelPresentation === 'hidden' ? 'sr-only' : 'flex items-center gap-[var(--spacing-8)]'}>
        <label
          htmlFor={fieldId}
          className="text-[var(--input-label-text)]"
          style={{
            fontSize: 'var(--input-label-font-size)',
            fontWeight: 'var(--input-label-font-weight)',
          }}
        >
          {label}
        </label>
        {(infoText || onInfoClick) && (
          <LibappFieldInfo label={label} onClick={onInfoClick}>{infoText}</LibappFieldInfo>
        )}
      </div>
      {infoText && <span id={`${fieldId}-info`} className="sr-only">{infoText}</span>}

      {/* Conteneur de saisie */}
      <div
        className={`flex items-center rounded-[var(--input-radius)] ${isError ? 'border-[length:var(--input-border-width-error)]' : 'border-[length:var(--input-border-width)]'} transition-colors ${isSearch ? "pl-[var(--input-padding-x)] pr-0" : "px-[var(--input-padding-x)]"} ${
          isTextarea ? 'min-h-[var(--input-height-textarea)] py-[var(--input-padding-y-textarea)] items-start' : isTransfer ? 'min-h-[var(--input-height-transfer)]' : 'min-h-[var(--input-height)]'
        } ${
          isDisabled
            ? 'bg-[var(--color-bg-default)] border-[var(--color-border-disabled)]'
            : 'bg-[var(--input-bg-default)]'
        } ${
          isError
            ? 'border-[var(--input-border-error)]'
            : state === 'Valid'
              ? 'border-[var(--input-border-default)]'
              : 'border-[var(--input-border-default)] focus-within:border-[var(--color-border-brand-default)]'
        }`}
      >
        {prefix && (
          <span className="text-[length:var(--font-size-16)] text-[var(--color-text-secondary)] mr-[var(--spacing-8)] shrink-0">
            {prefix}
          </span>
        )}

        {isQuantity && (
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={isDisabled}
            aria-label="Diminuer"
            className="libapp-focus-icon p-[var(--spacing-4)] bg-transparent border-0 text-[var(--color-icon-primary)] cursor-pointer mr-[var(--spacing-8)]"
          >
            <Minus className="size-[var(--input-icon-size)]" />
          </button>
        )}

        {isTextarea ? (
          <textarea
            id={fieldId}
            aria-describedby={describedBy}
            aria-invalid={isError}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={isDisabled}
            readOnly={isReadOnly}
            maxLength={maxLength}
            className="w-full h-full bg-transparent border-0 resize-none text-[length:var(--font-size-16)] font-semibold text-[var(--input-text-filled)] placeholder:text-[var(--input-text-placeholder)] focus:outline-none"
          />
        ) : (
          <input
            id={fieldId}
            inputMode={inputMode}
            autoComplete={autoComplete}
            maxLength={maxLength}
            aria-describedby={describedBy}
            type={isPassword && !passwordVisible ? 'password' : 'text'}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={isDisabled}
            readOnly={isReadOnly}
            aria-invalid={isError}
            className={`flex-1 min-w-0 bg-transparent border-0 focus:outline-none ${
              isTransfer
                ? 'text-[length:var(--font-size-32)] font-semibold'
                : 'text-[length:var(--font-size-16)] font-semibold'
            } ${
              isDisabled
                ? 'text-[var(--input-text-disabled)]'
                : 'text-[var(--input-text-filled)] placeholder:text-[var(--input-text-placeholder)]'
            }`}
          />
        )}

        {state === 'Valid' && (
          <span role="status" className="ml-[var(--spacing-8)] flex h-[var(--icon-size-24)] w-[var(--icon-size-24)] shrink-0 items-center justify-center text-[var(--color-icon-status-success)]">
            <AppIcon name="check-circle" size={24} />
            <span className="sr-only">Saisie valide</span>
          </span>
        )}

        {(showCurrency || isPrice || isTransfer || isQuantity) && (
          <span
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className={`ml-[var(--spacing-8)] shrink-0 text-[var(--color-text-tertiary)] ${
              isTransfer ? 'text-[length:var(--font-size-32)]' : isPrice ? 'text-[length:var(--font-size-24)]' : 'text-[length:var(--font-size-14)] leading-[var(--line-height-22)]'
            }`}
          >
            {currency}
          </span>
        )}

        {isQuantity && (
          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={isDisabled}
            aria-label="Augmenter"
            className="libapp-focus-icon p-[var(--spacing-4)] bg-transparent border-0 text-[var(--color-icon-primary)] cursor-pointer ml-[var(--spacing-8)]"
          >
            <AppIcon name="plus" className="size-[var(--input-icon-size)]" />
          </button>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setPasswordVisible((v) => !v)}
            aria-label={passwordVisible ? 'Masquer' : 'Afficher'}
            className="libapp-focus-icon p-[var(--spacing-4)] bg-transparent border-0 text-[var(--color-icon-secondary)] cursor-pointer ml-[var(--spacing-8)]"
          >
            {passwordVisible ? <AppIcon name="eye-off" className="size-[var(--input-icon-size)]" /> : <AppIcon name="eye" className="size-[var(--input-icon-size)]" />}
          </button>
        )}

        {isSearch && (
          <button
            type="button"
            onClick={onSearchAction}
            className="libapp-focus-inset libapp-focus-inverse ml-[var(--spacing-8)] inline-flex self-stretch items-center justify-center gap-[var(--spacing-8)] px-[var(--spacing-12)] py-0 rounded-r-[inherit] bg-[var(--color-bg-brand-default)] text-[var(--color-text-inverse)] text-[length:var(--font-size-14)] leading-[var(--line-height-22)] font-semibold border-0 cursor-pointer shrink-0"
          >
            <AppIcon name="search" className="size-[var(--size-icon-16)]" />
            <span>Rechercher</span>
          </button>
        )}
      </div>

      {/* Pied de champ : Helper / Compteur / Popover error */}
      {isTextarea && (
        <div className="text-right text-[length:var(--font-size-12)] text-[var(--color-text-secondary)]">
          {value.length}/{maxLength}
        </div>
      )}

      {helperText && !isError && (
        <p id={`${fieldId}-help`} className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] text-[var(--color-text-secondary)] m-0">{helperText}</p>
      )}

      {isError && errorMessage && (
        <div
          id={`${fieldId}-error`}
          role="alert"
          className="libapp-field-error"
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
});
LibappInput.displayName = 'LibappInput';
