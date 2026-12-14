'use client';

import {
  Footprints,
  LayoutGrid,
  PanelTop,
  SlidersHorizontal,
  Sparkles,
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
  general: SlidersHorizontal,
  header: PanelTop,
  hero: Sparkles,
  featuredProducts: LayoutGrid,
  footer: Footprints,
};

export function CustomizationSidebar() {
  const { theme, activeTab, setActiveTab, updateField } = useTheme();

  const activeFields = TAB_FORM_SCHEMAS[activeTab];
  const activeValues = theme[activeTab] as unknown as Record<string, unknown>;
  const activeTabMeta = TAB_ITEMS.find((item) => item.key === activeTab);

  return (
    <aside className="flex h-full w-full flex-col border-r border-studio-border bg-studio-surface lg:w-[360px] lg:shrink-0">
      <nav
        aria-label="Theme sections"
        className="flex gap-1 overflow-x-auto border-b border-studio-border px-2.5 py-2 studio-scroll"
      >
        {TAB_ITEMS.map((tab) => {
          const Icon = TAB_ICONS[tab.key];
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                isActive
                  ? 'bg-studio-accent text-studio-accent-fg'
                  : 'text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto px-4 py-4 studio-scroll">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-studio-text">
            {activeTabMeta?.label}
          </h2>
          <p className="mt-0.5 text-xs text-studio-text-muted">
            Changes apply immediately in the live preview.
          </p>
        </div>

        <DynamicFormRenderer
          fields={activeFields}
          values={activeValues}
          onChange={(fieldName, value) =>
            updateField(activeTab, fieldName, value)
          }
        />
      </div>

      <SectionOrderList />
    </aside>
  );
}
