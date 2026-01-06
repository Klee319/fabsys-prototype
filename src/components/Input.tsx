import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helpText, className = '', id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--color-text)]"
          >
            {label}
            {props.required && <span className="text-[var(--color-error)] ml-0.5">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-2.5 text-base
            border rounded-lg
            bg-[var(--color-surface-light)]
            text-[var(--color-text)]
            transition-all duration-200
            placeholder:text-[var(--color-text-muted)]
            focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]
            disabled:bg-[var(--color-surface-dark)] disabled:cursor-not-allowed disabled:text-[var(--color-text-muted)]
            ${error ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/30 focus:border-[var(--color-error)]' : 'border-[var(--color-border)]'}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-sm text-[var(--color-error)]">{error}</p>
        )}
        {helpText && !error && (
          <p className="text-sm text-[var(--color-text-secondary)]">{helpText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
