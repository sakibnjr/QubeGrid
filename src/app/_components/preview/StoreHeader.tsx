'use client';

import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { cn } from '@/app/_lib/cn';
import { sanitizeHref } from '@/app/_lib/themeStyle';
import type { HeaderSettings, PreviewMode } from '@/app/_types/theme';

interface StoreHeaderProps {
  storeName: string;
  header: HeaderSettings;
  previewMode: PreviewMode;
  bagCount: number;
}

export function StoreHeader({
  storeName,
  header,
  previewMode,
  bagCount,
}: StoreHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brokenLogoUrl, setBrokenLogoUrl] = useState<string | null>(null);

  const isMobile = previewMode === 'mobile';
  const showLogoImage =
    Boolean(header.logoUrl.trim()) && brokenLogoUrl !== header.logoUrl;

  return (
    <header className="border-b border-zinc-200 bg-white">
      {header.showAnnouncementBar && (
        <div
          className="px-4 py-2 text-center text-xs font-medium tracking-wide"
          style={{
            backgroundColor: 'var(--store-primary)',
            color: 'var(--store-primary-fg)',
          }}
        >
          {header.announcementText || 'Free standard shipping on orders over $90'}
        </div>
      )}

      <div
        className={cn(
          'mx-auto flex items-center justify-between gap-4',
          isMobile ? 'px-4 py-3.5' : 'max-w-6xl px-8 py-4'
        )}
      >
        <div className="flex items-center gap-3">
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle storefront navigation"
              className="rounded p-1 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          )}

          <a
            href="#top"
            onClick={(event) => event.preventDefault()}
            className="flex items-center gap-2 text-zinc-900"
          >
            {showLogoImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={header.logoUrl}
                alt={storeName || 'Store logo'}
                onError={() => setBrokenLogoUrl(header.logoUrl)}
                className="h-7 max-w-[140px] object-contain"
              />
            ) : (
              <span className="text-base font-semibold tracking-tight">
                {storeName || 'Storefront'}
              </span>
            )}
          </a>
        </div>

        {!isMobile && (
          <nav
            aria-label="Storefront navigation"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {header.navItems.map((item) => (
              <a
                key={item.id}
                href={sanitizeHref(item.href)}
                onClick={(event) => event.preventDefault()}
                className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
              >
                {item.label || 'Untitled'}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3 text-zinc-700">
          <button
            type="button"
            aria-label="Search store"
            className="rounded p-1 hover:bg-zinc-100 cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            className="relative flex items-center gap-1 rounded p-1 hover:bg-zinc-100 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            {bagCount > 0 && (
              <span
                className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                style={{
                  backgroundColor: 'var(--store-secondary)',
                  color: 'var(--store-secondary-fg)',
                }}
              >
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {isMobile && mobileMenuOpen && (
        <nav
          aria-label="Mobile storefront navigation"
          className="border-t border-zinc-100 bg-zinc-50 px-4 py-3"
        >
          <ul className="space-y-2">
            {header.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={sanitizeHref(item.href)}
                  onClick={(event) => {
                    event.preventDefault();
                    setMobileMenuOpen(false);
                  }}
                  className="block py-1 text-xs font-medium text-zinc-700 hover:text-zinc-950"
                >
                  {item.label || 'Untitled'}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
