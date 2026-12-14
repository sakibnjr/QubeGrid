'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import { StoreFeaturedProducts } from '@/app/_components/preview/StoreFeaturedProducts';
import { StoreFooter } from '@/app/_components/preview/StoreFooter';
import { StoreHeader } from '@/app/_components/preview/StoreHeader';
import { StoreHero } from '@/app/_components/preview/StoreHero';
import { useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import { buildStorefrontCssVars } from '@/app/_lib/themeStyle';
import type { SectionKey } from '@/app/_types/theme';

export function PreviewCanvas() {
  const { theme, previewMode } = useTheme();
  const [bagCount, setBagCount] = useState(0);

  const isMobile = previewMode === 'mobile';
  const cssVars = buildStorefrontCssVars(theme.general);
  const storeSlug =
    (theme.general.storeName || 'storefront')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'storefront';

  const renderSection = (key: SectionKey) => {
    switch (key) {
      case 'header':
        return (
          <StoreHeader
            key={key}
            storeName={theme.general.storeName}
            header={theme.header}
            previewMode={previewMode}
            bagCount={bagCount}
          />
        );
      case 'hero':
        return (
          <StoreHero key={key} hero={theme.hero} previewMode={previewMode} />
        );
      case 'featuredProducts':
        return (
          <StoreFeaturedProducts
            key={key}
            featured={theme.featuredProducts}
            previewMode={previewMode}
            onAddToBag={() => setBagCount((count) => count + 1)}
          />
        );
      case 'footer':
        return (
          <StoreFooter
            key={key}
            storeName={theme.general.storeName}
            footer={theme.footer}
            previewMode={previewMode}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center overflow-y-auto bg-studio-bg p-4 sm:p-6 studio-scroll">
      <div
        className={cn(
          'flex w-full flex-col overflow-hidden border border-studio-border bg-white shadow-md transition-all duration-300 ease-out',
          isMobile
            ? 'max-w-[390px] rounded-[28px] border-[6px] border-zinc-900 shadow-xl'
            : 'max-w-[1160px] rounded-xl'
        )}
      >
        <div
          className={cn(
            'flex shrink-0 items-center justify-between border-b border-studio-border bg-studio-surface-subtle px-3.5 transition-all duration-300',
            isMobile ? 'h-8 justify-center' : 'h-9'
          )}
        >
          {isMobile ? (
            <div className="h-1.5 w-14 rounded-full bg-zinc-300" />
          ) : (
            <>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              </div>

              <div className="flex items-center gap-1.5 rounded-md border border-studio-border bg-white px-3 py-0.5 text-[11px] text-studio-text-muted">
                <Lock className="h-2.5 w-2.5" />
                <span className="font-mono">{storeSlug}.store</span>
              </div>

              <span className="w-10 text-right font-mono text-[10px] text-studio-text-muted">
                Live
              </span>
            </>
          )}
        </div>

        <div
          style={cssVars}
          className={cn(
            'storefront-scope flex-1 overflow-y-auto bg-white studio-scroll',
            isMobile && 'max-h-[720px]'
          )}
        >
          {theme.sectionOrder.map(renderSection)}
        </div>
      </div>
    </div>
  );
}
