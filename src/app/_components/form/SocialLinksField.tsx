'use client';

import { Plus, Trash2 } from 'lucide-react';
import { SOCIAL_PLATFORM_OPTIONS } from '@/app/_constants/defaults';
import type { SocialLink, SocialPlatform } from '@/app/_types/theme';
import { Button } from '@/app/_ui/Button';
import { Input } from '@/app/_ui/Input';
import { Select } from '@/app/_ui/Select';

interface SocialLinksFieldProps {
  links: SocialLink[];
  onChange: (links: SocialLink[]) => void;
}

export function SocialLinksField({ links, onChange }: SocialLinksFieldProps) {
  const updateLink = (id: string, patch: Partial<SocialLink>) => {
    onChange(
      links.map((link) => (link.id === id ? { ...link, ...patch } : link))
    );
  };

  const removeLink = (id: string) => {
    onChange(links.filter((link) => link.id !== id));
  };

  const addLink = () => {
    onChange([
      ...links,
      {
        id: `soc-${Date.now()}`,
        platform: 'instagram',
        url: 'https://instagram.com/',
      },
    ]);
  };

  return (
    <div className="space-y-2">
      {links.length === 0 && (
        <p className="rounded-md border border-dashed border-studio-border px-3 py-3 text-center text-xs text-studio-text-muted">
          No social links configured.
        </p>
      )}

      {links.map((link) => (
        <div
          key={link.id}
          className="rounded-md border border-studio-border bg-studio-surface-subtle p-2 space-y-1.5"
        >
          <div className="flex items-center gap-1.5">
            <div className="flex-1">
              <Select
                value={link.platform}
                onChange={(event) =>
                  updateLink(link.id, {
                    platform: event.target.value as SocialPlatform,
                  })
                }
                aria-label="Social platform"
                className="h-8 text-xs"
              >
                {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeLink(link.id)}
              aria-label={`Remove ${link.platform} link`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Input
            type="url"
            value={link.url}
            onChange={(event) =>
              updateLink(link.id, { url: event.target.value })
            }
            placeholder="https://..."
            aria-label="Social profile URL"
            className="h-8 font-mono text-xs"
          />
        </div>
      ))}

      <Button
        variant="secondary"
        size="sm"
        onClick={addLink}
        className="w-full justify-center"
      >
        <Plus className="h-3.5 w-3.5" />
        Add social link
      </Button>
    </div>
  );
}
