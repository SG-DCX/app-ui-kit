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
    <div {...props} ref={ref} className={`flex flex-col gap-2 w-full ${className}`}>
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
        className={`flex items-center rounded-[8px] border transition-colors ${isSearch ? "pl-3 pr-0" : "px-3"} ${
          isTextarea ? 'min-h-[96px] py-[var(--input-padding-y-textarea)] items-start' : isTransfer ? 'min-h-[var(--input-height-transfer)]' : 'min-h-[var(--input-height)]'
        } ${
          isDisabled
            ? 'bg-[var(--color-bg-default)] border-[var(--color-border-disabled)]'
            : 'bg-[var(--input-bg-default)]'
        } ${
          isError
            ? 'border-[var(--input-border-error)] border-[1.5px]'
            : state === 'Valid'
              ? 'border-[var(--input-border-default)]'
              : 'border-[var(--input-border-default)] focus-within:border-[var(--color-border-brand-default)]'
        }`}
      >
        {prefix && (
          <span className="text-[16px] text-[var(--color-text-secondary)] mr-2 shrink-0">
            {prefix}
          </span>
        )}

        {isQuantity && (
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={isDisabled}
            aria-label="Diminuer"
            className="p-1 bg-transparent border-0 text-[var(--color-icon-primary)] cursor-pointer mr-2"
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
            className="w-full h-full bg-transparent border-0 resize-none text-[16px] font-semibold text-[var(--input-text-filled)] placeholder:text-[var(--input-text-placeholder)] focus:outline-none"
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
                ? 'text-[32px] font-semibold'
                : 'text-[16px] font-semibold'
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
            className={`ml-2 shrink-0 text-[var(--color-text-tertiary)] ${
              isTransfer ? 'text-[36px]' : isPrice ? 'text-[24px]' : 'text-[14px]'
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
            className="p-1 bg-transparent border-0 text-[var(--color-icon-primary)] cursor-pointer ml-2"
          >
            <AppIcon name="plus" className="size-[var(--input-icon-size)]" />
          </button>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setPasswordVisible((v) => !v)}
            aria-label={passwordVisible ? 'Masquer' : 'Afficher'}
            className="p-1 bg-transparent border-0 text-[var(--color-icon-secondary)] cursor-pointer ml-2"
          >
            {passwordVisible ? <AppIcon name="eye-off" className="size-[var(--input-icon-size)]" /> : <AppIcon name="eye" className="size-[var(--input-icon-size)]" />}
          </button>
        )}

        {isSearch && (
          <button
            type="button"
            onClick={onSearchAction}
            className="ml-2 inline-flex self-stretch items-center justify-center gap-[var(--spacing-8)] px-3 py-0 rounded-r-[inherit] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-text-inverse)] bg-[var(--color-bg-brand-default)] text-[var(--color-text-inverse)] text-[14px] font-semibold border-0 cursor-pointer shrink-0"
          >
            <AppIcon name="search" className="w-4 h-4" />
            <span>Rechercher</span>
          </button>
        )}
      </div>

      {/* Pied de champ : Helper / Compteur / Popover error */}
      {isTextarea && (
        <div className="text-right text-[12px] text-[var(--color-text-secondary)]">
          {value.length}/{maxLength}
        </div>
      )}

      {helperText && !isError && (
        <p id={`${fieldId}-help`} className="text-[14px] text-[var(--color-text-secondary)] m-0">{helperText}</p>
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
