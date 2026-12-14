'use client';

import { COLOR_SWATCHES } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';
import { Input } from '@/app/_ui/Input';

interface ColorFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorField({ id, value, onChange }: ColorFieldProps) {
  const safePickerValue = /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#18181b';

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label
          className="relative h-9 w-10 shrink-0 cursor-pointer overflow-hidden rounded-md border border-studio-border"
          style={{ backgroundColor: safePickerValue }}
        >
          <input
            type="color"
            value={safePickerValue}
            onChange={(event) => onChange(event.target.value)}
            aria-label="Pick color"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
        <Input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="#18181b"
          className="font-mono text-xs uppercase"
          maxLength={7}
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {COLOR_SWATCHES.map((swatch) => {
          const active = value.toLowerCase() === swatch.toLowerCase();
          return (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange(swatch)}
              aria-label={`Select color ${swatch}`}
              className={cn(
                'h-5 w-5 rounded-full border transition-transform cursor-pointer',
                active
                  ? 'scale-110 border-zinc-900 ring-2 ring-zinc-900/20'
                  : 'border-black/15 hover:scale-105'
              )}
              style={{ backgroundColor: swatch }}
            />
          );
        })}
      </div>
    </div>
  );
}
