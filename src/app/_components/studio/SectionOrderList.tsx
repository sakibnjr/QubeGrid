'use client';

import { useState } from 'react';
import type { ComponentType, DragEvent } from 'react';
import { Image, PanelBottom, PanelTop, ShoppingBag } from 'lucide-react';
import { SectionOrderItem } from '@/app/_components/studio/SectionOrderItem';
import { useTheme } from '@/app/_hooks/ThemeContext';
import type { SectionKey } from '@/app/_types/theme';

interface SectionOrderListProps {
  onSelectSection: (key: SectionKey) => void;
}

const SECTION_ICONS: Record<SectionKey, ComponentType<{ className?: string }>> =
  {
    header: PanelTop,
    hero: Image,
    featuredProducts: ShoppingBag,
    footer: PanelBottom,
  };

export function SectionOrderList({ onSelectSection }: SectionOrderListProps) {
  const { theme, reorderSections, updateField } = useTheme();
  const [draggedKey, setDraggedKey] = useState<SectionKey | null>(null);
  const [dropTargetKey, setDropTargetKey] = useState<SectionKey | null>(null);

  const isSectionDisabled = (key: SectionKey): boolean => {
    if (key === 'hero') return !theme.hero.enabled;
    if (key === 'featuredProducts') return !theme.featuredProducts.enabled;
    return false;
  };

  const getSectionSummary = (key: SectionKey): string => {
    switch (key) {
      case 'header':
        return `${theme.header.navItems.length} nav links`;
      case 'hero':
        return theme.hero.enabled ? 'Visible banner' : 'Hidden';
      case 'featuredProducts':
        return theme.featuredProducts.enabled
          ? `Up to ${theme.featuredProducts.productCount} products`
          : 'Hidden';
      case 'footer':
        return `${theme.footer.socialLinks.length} social links`;
    }
  };

  const toggleVisibility = (key: SectionKey) => {
    if (key === 'hero') {
      updateField('hero', 'enabled', !theme.hero.enabled);
    } else if (key === 'featuredProducts') {
      updateField(
        'featuredProducts',
        'enabled',
        !theme.featuredProducts.enabled
      );
    }
  };

  const moveSection = (fromIndex: number, toIndex: number) => {
    if (
      fromIndex === toIndex ||
      toIndex < 0 ||
      toIndex >= theme.sectionOrder.length
    ) {
      return;
    }
    const next = [...theme.sectionOrder];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    reorderSections(next);
  };

  const handleDrop = (
    event: DragEvent<HTMLLIElement>,
    targetKey: SectionKey
  ) => {
    event.preventDefault();
    const sourceKey =
      draggedKey ?? (event.dataTransfer.getData('text/plain') as SectionKey);
    if (sourceKey && sourceKey !== targetKey) {
      const fromIndex = theme.sectionOrder.indexOf(sourceKey);
      const toIndex = theme.sectionOrder.indexOf(targetKey);
      if (fromIndex !== -1 && toIndex !== -1) {
        moveSection(fromIndex, toIndex);
      }
    }
    setDraggedKey(null);
    setDropTargetKey(null);
  };

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-studio-border bg-studio-surface-subtle px-3 py-2 text-[11px] text-studio-text-muted">
        Drag sections to change their order on the storefront, or click a
        section to edit its content.
      </div>

      <ul className="space-y-2">
        {theme.sectionOrder.map((key, index) => (
          <SectionOrderItem
            key={key}
            sectionKey={key}
            Icon={SECTION_ICONS[key]}
            summary={getSectionSummary(key)}
            disabled={isSectionDisabled(key)}
            toggleable={key === 'hero' || key === 'featuredProducts'}
            isFirst={index === 0}
            isLast={index === theme.sectionOrder.length - 1}
            isDragging={draggedKey === key}
            isDropTarget={dropTargetKey === key && draggedKey !== key}
            onSelect={() => onSelectSection(key)}
            onToggleVisibility={() => toggleVisibility(key)}
            onMoveUp={() => moveSection(index, index - 1)}
            onMoveDown={() => moveSection(index, index + 1)}
            onDragStart={(event) => {
              setDraggedKey(key);
              event.dataTransfer.effectAllowed = 'move';
              event.dataTransfer.setData('text/plain', key);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = 'move';
              if (draggedKey && draggedKey !== key) setDropTargetKey(key);
            }}
            onDragLeave={() => setDropTargetKey(null)}
            onDrop={(event) => handleDrop(event, key)}
            onDragEnd={() => {
              setDraggedKey(null);
              setDropTargetKey(null);
            }}
          />
        ))}
      </ul>
    </div>
  );
}
