import type { SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/app/_lib/cn';

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(
          'w-full h-9 appearance-none rounded-md border border-studio-border bg-studio-surface pl-2.5 pr-8 text-sm text-studio-text',
          'transition-colors cursor-pointer',
          'focus:outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-900/10',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-studio-text-muted"
      />
    </div>
  );
}
