'use client';

import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_PLATFORM_OPTIONS } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';
import { sanitizeHref } from '@/app/_lib/themeStyle';
import type { FooterSettings, PreviewMode } from '@/app/_types/theme';

interface StoreFooterProps {
  storeName: string;
  footer: FooterSettings;
  previewMode: PreviewMode;
}

export function StoreFooter({
  storeName,
  footer,
  previewMode,
}: StoreFooterProps) {
  const isMobile = previewMode === 'mobile';

  const getPlatformLabel = (platform: string) =>
    SOCIAL_PLATFORM_OPTIONS.find((item) => item.value === platform)?.label ??
    platform;

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 text-zinc-700">
      <div
        className={cn(
          'mx-auto max-w-6xl',
          isMobile ? 'px-5 py-9' : 'px-8 py-12'
        )}
      >
        <div
          className={cn(
            'flex justify-between gap-8',
            isMobile ? 'flex-col' : 'flex-row items-start'
          )}
        >
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--store-secondary)' }}
              />
              <span className="text-sm font-semibold text-zinc-900">
                {storeName || 'Storefront'}
              </span>
            </div>
            {footer.description && (
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-500">
                {footer.description}
              </p>
            )}
          </div>

          {footer.socialLinks.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Follow
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
                {footer.socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={sanitizeHref(link.url)}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={(event) => event.preventDefault()}
                      className="inline-flex items-center gap-0.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                    >
                      <span>{getPlatformLabel(link.platform)}</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-zinc-200/80 pt-5 text-[11px] text-zinc-400">
          {footer.copyrightText || `© ${new Date().getFullYear()} ${storeName}`}
        </div>
      </div>
    </footer>
  );
}
