'use client';

import { Check } from 'lucide-react';
import { PREDEFINED_PRODUCTS } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';

interface ProductPickerFieldProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function ProductPickerField({
  selectedIds,
  onChange,
}: ProductPickerFieldProps) {
  const toggleProduct = (productId: string) => {
    if (selectedIds.includes(productId)) {
      onChange(selectedIds.filter((id) => id !== productId));
    } else {
      onChange([...selectedIds, productId]);
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px] text-studio-text-muted">
        <span>{selectedIds.length} selected</span>
        <span>{PREDEFINED_PRODUCTS.length} in catalog</span>
      </div>

      <div className="max-h-64 space-y-1.5 overflow-y-auto pr-0.5 studio-scroll">
        {PREDEFINED_PRODUCTS.map((product) => {
          const checked = selectedIds.includes(product.id);
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => toggleProduct(product.id)}
              aria-pressed={checked}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-md border p-1.5 text-left transition-colors cursor-pointer',
                checked
                  ? 'border-zinc-900 bg-zinc-900/[0.03]'
                  : 'border-studio-border bg-studio-surface hover:border-studio-border-strong'
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-10 w-10 shrink-0 rounded object-cover bg-zinc-100"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-studio-text">
                  {product.name}
                </p>
                <p className="text-[11px] text-studio-text-muted">
                  {product.category} · ${product.price}
                </p>
              </div>
              <span
                className={cn(
                  'mr-1 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                  checked
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-300 bg-white'
                )}
              >
                {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
