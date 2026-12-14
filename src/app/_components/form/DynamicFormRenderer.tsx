'use client';

import { ColorField } from '@/app/_components/form/ColorField';
import { ImageField } from '@/app/_components/form/ImageField';
import { NavItemsField } from '@/app/_components/form/NavItemsField';
import { ProductPickerField } from '@/app/_components/form/ProductPickerField';
import { SocialLinksField } from '@/app/_components/form/SocialLinksField';
import type { FieldConfig, NavItem, SocialLink } from '@/app/_types/theme';
import { Input } from '@/app/_ui/Input';
import { Select } from '@/app/_ui/Select';
import { Switch } from '@/app/_ui/Switch';
import { Textarea } from '@/app/_ui/Textarea';

interface DynamicFormRendererProps {
  fields: FieldConfig[];
  values: Record<string, unknown>;
  onChange: (fieldName: string, value: unknown) => void;
}

export function DynamicFormRenderer({
  fields,
  values,
  onChange,
}: DynamicFormRendererProps) {
  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const fieldId = `field-${field.name}`;
        const rawValue = values[field.name];

        if (field.type === 'switch') {
          return (
            <div
              key={field.name}
              className="flex items-start justify-between gap-3 rounded-lg border border-studio-border bg-studio-surface-subtle p-3"
            >
              <div>
                <label
                  htmlFor={fieldId}
                  className="block text-xs font-medium text-studio-text cursor-pointer"
                >
                  {field.label}
                </label>
                {field.description && (
                  <p className="mt-0.5 text-[11px] leading-relaxed text-studio-text-muted">
                    {field.description}
                  </p>
                )}
              </div>
              <Switch
                id={fieldId}
                checked={Boolean(rawValue)}
                onChange={(checked) => onChange(field.name, checked)}
                ariaLabel={field.label}
              />
            </div>
          );
        }

        return (
          <div key={field.name} className="space-y-1.5">
            <label
              htmlFor={fieldId}
              className="block text-xs font-medium text-studio-text"
            >
              {field.label}
            </label>

            {field.type === 'text' && (
              <Input
                id={fieldId}
                value={String(rawValue ?? '')}
                placeholder={field.placeholder}
                onChange={(event) => onChange(field.name, event.target.value)}
              />
            )}

            {field.type === 'textarea' && (
              <Textarea
                id={fieldId}
                rows={field.rows ?? 3}
                value={String(rawValue ?? '')}
                placeholder={field.placeholder}
                onChange={(event) => onChange(field.name, event.target.value)}
              />
            )}

            {field.type === 'number' && (
              <div className="flex items-center gap-3">
                <input
                  id={fieldId}
                  type="range"
                  min={field.min}
                  max={field.max}
                  value={Number(rawValue ?? field.min)}
                  onChange={(event) =>
                    onChange(field.name, Number(event.target.value))
                  }
                  className="flex-1 accent-zinc-900 cursor-pointer"
                />
                <span className="w-8 rounded-md border border-studio-border bg-studio-surface-subtle py-1 text-center font-mono text-xs font-medium text-studio-text">
                  {Number(rawValue ?? field.min)}
                </span>
              </div>
            )}

            {field.type === 'select' && (
              <Select
                id={fieldId}
                value={String(rawValue ?? '')}
                onChange={(event) => onChange(field.name, event.target.value)}
              >
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            )}

            {field.type === 'color' && (
              <ColorField
                id={fieldId}
                value={String(rawValue ?? '#18181b')}
                onChange={(color) => onChange(field.name, color)}
              />
            )}

            {field.type === 'image' && (
              <ImageField
                id={fieldId}
                value={String(rawValue ?? '')}
                placeholder={field.placeholder}
                onChange={(url) => onChange(field.name, url)}
              />
            )}

            {field.type === 'nav-items' && (
              <NavItemsField
                items={Array.isArray(rawValue) ? (rawValue as NavItem[]) : []}
                onChange={(items) => onChange(field.name, items)}
              />
            )}

            {field.type === 'social-links' && (
              <SocialLinksField
                links={
                  Array.isArray(rawValue) ? (rawValue as SocialLink[]) : []
                }
                onChange={(links) => onChange(field.name, links)}
              />
            )}

            {field.type === 'product-picker' && (
              <ProductPickerField
                selectedIds={
                  Array.isArray(rawValue) ? (rawValue as string[]) : []
                }
                onChange={(ids) => onChange(field.name, ids)}
              />
            )}

            {field.description && (
              <p className="text-[11px] leading-relaxed text-studio-text-muted">
                {field.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
