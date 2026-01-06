import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';

interface SelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface SelectMenuProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
}

export function SelectMenu({
  options,
  value,
  onChange,
  placeholder = '選択してください',
  label,
  disabled = false,
}: SelectMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // クリック外で閉じる
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // キーボード操作
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    } else if (event.key === 'ArrowDown' && isOpen) {
      event.preventDefault();
      const currentIndex = options.findIndex((opt) => opt.value === value);
      const nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
      if (!options[nextIndex].disabled) {
        onChange(options[nextIndex].value);
      }
    } else if (event.key === 'ArrowUp' && isOpen) {
      event.preventDefault();
      const currentIndex = options.findIndex((opt) => opt.value === value);
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
      if (!options[prevIndex].disabled) {
        onChange(options[prevIndex].value);
      }
    }
  };

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) return;
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className="space-y-1.5" ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text)]">
          {label}
        </label>
      )}
      <div className="relative">
        {/* トリガーボタン */}
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={`
            w-full px-4 py-3 text-left rounded-xl border transition-all duration-200
            flex items-center justify-between gap-3
            ${disabled
              ? 'bg-[var(--color-surface-dark)] border-[var(--color-border)] text-[var(--color-text-muted)] cursor-not-allowed'
              : isOpen
                ? 'bg-[var(--color-surface-light)] border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30'
                : 'bg-[var(--color-surface-light)] border-[var(--color-border)] hover:border-[var(--color-border-light)]'
            }
          `}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={`flex items-center gap-3 ${selectedOption ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}`}>
            {selectedOption?.icon}
            {selectedOption?.label || placeholder}
          </span>
          <svg
            className={`w-5 h-5 text-[var(--color-text-secondary)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* ドロップダウンメニュー */}
        {isOpen && (
          <div
            className="absolute z-50 w-full mt-2 py-2 bg-[var(--color-surface-light)] border border-[var(--color-border)] rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
            role="listbox"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option)}
                disabled={option.disabled}
                className={`
                  w-full px-4 py-3 text-left flex items-center gap-3 transition-colors
                  ${option.disabled
                    ? 'text-[var(--color-text-muted)] cursor-not-allowed'
                    : option.value === value
                      ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-card-hover)]'
                  }
                `}
                role="option"
                aria-selected={option.value === value}
              >
                {option.icon && (
                  <span className={option.value === value ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}>
                    {option.icon}
                  </span>
                )}
                <span className="flex-1">{option.label}</span>
                {option.value === value && (
                  <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
