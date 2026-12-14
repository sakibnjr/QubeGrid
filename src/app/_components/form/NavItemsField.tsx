'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { NavItem } from '@/app/_types/theme';
import { Button } from '@/app/_ui/Button';
import { Input } from '@/app/_ui/Input';

interface NavItemsFieldProps {
  items: NavItem[];
  onChange: (items: NavItem[]) => void;
}

export function NavItemsField({ items, onChange }: NavItemsFieldProps) {
  const updateItem = (id: string, patch: Partial<NavItem>) => {
    onChange(
      items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([
      ...items,
      {
        id: `nav-${Date.now()}`,
        label: 'New Link',
        href: '#',
      },
    ]);
  };

  return (
    <div className="space-y-2">
      {items.length === 0 && (
        <p className="rounded-md border border-dashed border-studio-border px-3 py-3 text-center text-xs text-studio-text-muted">
          No navigation links yet.
        </p>
      )}

      {items.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-[1fr_1fr_auto] items-center gap-1.5"
        >
          <Input
            value={item.label}
            onChange={(event) =>
              updateItem(item.id, { label: event.target.value })
            }
            placeholder="Label"
            aria-label="Menu item label"
            className="h-8 text-xs"
          />
          <Input
            value={item.href}
            onChange={(event) =>
              updateItem(item.id, { href: event.target.value })
            }
            placeholder="#section"
            aria-label="Menu item URL"
            className="h-8 font-mono text-xs"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.label || 'menu item'}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}

      <Button
        variant="secondary"
        size="sm"
        onClick={addItem}
        className="w-full justify-center"
      >
        <Plus className="h-3.5 w-3.5" />
        Add menu item
      </Button>
    </div>
  );
}
