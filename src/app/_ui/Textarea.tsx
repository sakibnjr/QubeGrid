import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/app/_lib/cn';

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-md border border-studio-border bg-studio-surface px-2.5 py-2 text-sm text-studio-text',
        'placeholder:text-zinc-400 transition-colors resize-y',
        'focus:outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-900/10',
        className
      )}
      {...props}
    />
  );
}
