'use client';

import {
  Image,
  Layers,
  Palette,
  PanelBottom,
  PanelTop,
  ShoppingBag,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { DynamicFormRenderer } from '@/app/_components/form/DynamicFormRenderer';
import { SectionOrderList } from '@/app/_components/studio/SectionOrderList';
import { TAB_ITEMS } from '@/app/_constants/defaults';
import { TAB_FORM_SCHEMAS } from '@/app/_constants/formSchemas';
import { useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import type { TabKey } from '@/app/_types/theme';

const TAB_ICONS: Record<TabKey, ComponentType<{ className?: string }>> = {
  general: Palette,
  header: PanelTop,
  hero: Image,
  featuredProducts: ShoppingBag,
  footer: PanelBottom,
};

const TAB_SHORT_LABELS: Record<TabKey, string> = {
  general: 'General',
  header: 'Header',
  hero: 'Hero',
  featuredProducts: 'Products',
  footer: 'Footer',
};

export function CustomizationSidebar() {
  const {
    theme,
    activeTab,
    setActiveTab,
    sidebarView,
    setSidebarView,
    updateField,
  } = useTheme();

  const showLayout = sidebarView === 'layout';
  const activeFields = TAB_FORM_SCHEMAS[activeTab];
  const activeValues = theme[activeTab] as unknown as Record<string, unknown>;
  const activeTabMeta = TAB_ITEMS.find((item) => item.key === activeTab);

  return (
    <aside className="flex h-full w-full flex-col border-r border-studio-border bg-studio-surface lg:w-[392px] lg:shrink-0 lg:flex-row">
      <nav
        aria-label="Theme sections"
        role="tablist"
        className="grid grid-cols-6 gap-1 border-b border-studio-border bg-studio-surface-subtle p-1.5 lg:flex lg:w-[72px] lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r lg:px-1.5 lg:py-2.5"
      >
        {TAB_ITEMS.map((tab) => {
          const Icon = TAB_ICONS[tab.key];
          const isActive = !showLayout && activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              title={tab.label}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[10px] font-medium transition-colors cursor-pointer',
                isActive
                  ? 'bg-studio-accent text-studio-accent-fg shadow-2xs'
                  : 'text-studio-text-muted hover:bg-zinc-200/60 hover:text-studio-text'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="leading-none tracking-tight">
                {TAB_SHORT_LABELS[tab.key]}
              </span>
            </button>
          );
        })}

        <div className="hidden lg:my-1.5 lg:block lg:border-t lg:border-studio-border" />

        <button
          type="button"
          role="tab"
          aria-selected={showLayout}
          title="Page Layout & Section Order"
          onClick={() => setSidebarView('layout')}
          className={cn(
            'relative flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[10px] font-medium transition-colors cursor-pointer',
            showLayout
              ? 'bg-studio-accent text-studio-accent-fg shadow-2xs'
              : 'text-studio-text-muted hover:bg-zinc-200/60 hover:text-studio-text'
          )}
        >
          <Layers className="h-4 w-4 shrink-0" />
          <span className="leading-none tracking-tight">Layout</span>
        </button>
      </nav>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="border-b border-studio-border px-4 py-3">
          <h2 className="text-sm font-semibold text-studio-text">
            {showLayout ? 'Page Layout' : activeTabMeta?.label}
          </h2>
          <p className="mt-0.5 text-[11px] text-studio-text-muted">
            {showLayout
              ? 'Reorder sections and control storefront visibility.'
              : 'Changes update the live storefront instantly.'}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 studio-scroll">
          {showLayout ? (
            <SectionOrderList onSelectSection={(key) => setActiveTab(key)} />
          ) : (
            <DynamicFormRenderer
              fields={activeFields}
              values={activeValues}
              onChange={(fieldName, value) =>
                updateField(activeTab, fieldName, value)
              }
            />
          )}
        </div>
      </div>
    </aside>
  );
}
