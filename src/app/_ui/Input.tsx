import type { InputHTMLAttributes } from 'react';
import { cn } from '@/app/_lib/cn';

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full h-9 rounded-md border border-studio-border bg-studio-surface px-2.5 text-sm text-studio-text',
        'placeholder:text-zinc-400 transition-colors',
        'focus:outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-900/10',
        'disabled:bg-studio-surface-subtle disabled:text-studio-text-muted',
        className
      )}
      {...props}
    />
  );
}
