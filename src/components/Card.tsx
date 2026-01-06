import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  selected?: boolean;
  hoverable?: boolean;
}

export function Card({
  children,
  className = '',
  padding = 'md',
  onClick,
  selected = false,
  hoverable = false,
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-5',
    lg: 'p-5 sm:p-6',
  };

  const interactiveStyles = onClick || hoverable
    ? 'cursor-pointer hover:bg-[var(--color-card-hover)] hover:border-[var(--color-primary)]/30 transition-all duration-200'
    : '';

  const selectedStyles = selected
    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10 ring-1 ring-[var(--color-primary)]'
    : 'border-[var(--color-border)]';

  return (
    <div
      className={`
        bg-[var(--color-card)] rounded-xl border
        ${paddingStyles[padding]}
        ${interactiveStyles}
        ${selectedStyles}
        ${className}
      `}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
