import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/app/_lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'icon';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-studio-accent text-studio-accent-fg hover:bg-zinc-800 border border-transparent',
  secondary:
    'bg-studio-surface text-studio-text border border-studio-border hover:bg-studio-surface-subtle hover:border-studio-border-strong',
  ghost:
    'bg-transparent text-studio-text-muted hover:text-studio-text hover:bg-zinc-100 border border-transparent',
  danger:
    'bg-studio-danger text-white hover:bg-red-700 border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-2.5 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
  icon: 'h-8 w-8 p-0 justify-center',
};

export function Button({
  variant = 'secondary',
  size = 'sm',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center font-medium rounded-md transition-colors cursor-pointer select-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20',
        'disabled:opacity-40 disabled:pointer-events-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}
