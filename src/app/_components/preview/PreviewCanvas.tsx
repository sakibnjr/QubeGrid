'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import { EditableSection } from '@/app/_components/preview/EditableSection';
import { StoreFeaturedProducts } from '@/app/_components/preview/StoreFeaturedProducts';
import { StoreFooter } from '@/app/_components/preview/StoreFooter';
import { StoreHeader } from '@/app/_components/preview/StoreHeader';
import { StoreHero } from '@/app/_components/preview/StoreHero';
import { useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import { buildStorefrontCssVars } from '@/app/_lib/themeStyle';
import type { SectionKey } from '@/app/_types/theme';

export function PreviewCanvas() {
  const {
    theme,
    activeTab,
    sidebarView,
    setActiveTab,
    previewMode,
    reorderSections,
    updateField,
  } = useTheme();
  const [bagCount, setBagCount] = useState(0);

  const isMobile = previewMode === 'mobile';
  const isTablet = previewMode === 'tablet';
  const isDesktop = previewMode === 'desktop';
  const cssVars = buildStorefrontCssVars(theme.general);
  const storeSlug =
    (theme.general.storeName || 'storefront')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'storefront';

  const isSectionVisible = (key: SectionKey): boolean => {
    if (key === 'hero') return theme.hero.enabled;
    if (key === 'featuredProducts') return theme.featuredProducts.enabled;
    return true;
  };

  const moveSection = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= theme.sectionOrder.length) return;
    const next = [...theme.sectionOrder];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    reorderSections(next);
  };

  const hideSection = (key: SectionKey) => {
    if (key === 'hero') updateField('hero', 'enabled', false);
    if (key === 'featuredProducts') {
      updateField('featuredProducts', 'enabled', false);
    }
  };

  const renderSectionBody = (key: SectionKey) => {
    switch (key) {
      case 'header':
        return (
          <StoreHeader
            storeName={theme.general.storeName}
            header={theme.header}
            previewMode={previewMode}
            bagCount={bagCount}
          />
        );
      case 'hero':
        return <StoreHero hero={theme.hero} previewMode={previewMode} />;
      case 'featuredProducts':
        return (
          <StoreFeaturedProducts
            featured={theme.featuredProducts}
            previewMode={previewMode}
            onAddToBag={() => setBagCount((count) => count + 1)}
          />
        );
      case 'footer':
        return (
          <StoreFooter
            storeName={theme.general.storeName}
            footer={theme.footer}
            previewMode={previewMode}
          />
        );
    }
  };

  return (
    <div
      className={cn(
        'flex h-full w-full flex-col items-center overflow-y-auto bg-studio-bg transition-all duration-300 studio-scroll',
        isDesktop ? 'p-0' : 'p-4 sm:p-6'
      )}
    >
      <div
        className={cn(
          'flex w-full flex-col overflow-hidden bg-white transition-all duration-300 ease-out',
          isDesktop && 'h-full max-w-none rounded-none border-0 shadow-none',
          isTablet &&
            'max-w-[768px] rounded-[20px] border-[5px] border-zinc-800 shadow-lg',
          isMobile &&
            'max-w-[390px] rounded-[28px] border-[6px] border-zinc-900 shadow-xl'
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

              <span className="w-12 text-right font-mono text-[10px] text-studio-text-muted">
                {isTablet ? '768px' : 'Live'}
              </span>
            </>
          )}
        </div>

        <div
          style={cssVars}
          className={cn(
            'storefront-scope flex-1 overflow-y-auto bg-white studio-scroll',
            isMobile && 'max-h-[720px]',
            isTablet && 'max-h-[820px]'
          )}
        >
          {theme.sectionOrder.map((key, index) => {
            if (!isSectionVisible(key)) return null;

            return (
              <EditableSection
                key={key}
                sectionKey={key}
                isSelected={sidebarView === 'section' && activeTab === key}
                canMoveUp={index > 0}
                canMoveDown={index < theme.sectionOrder.length - 1}
                canHide={key === 'hero' || key === 'featuredProducts'}
                onSelect={() => setActiveTab(key)}
                onMoveUp={() => moveSection(index, index - 1)}
                onMoveDown={() => moveSection(index, index + 1)}
                onHide={() => hideSection(key)}
              >
                {renderSectionBody(key)}
              </EditableSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}
