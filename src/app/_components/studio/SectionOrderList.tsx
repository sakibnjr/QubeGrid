'use client';

import { useState } from 'react';
import type { DragEvent } from 'react';
import { ArrowDown, ArrowUp, EyeOff, GripVertical } from 'lucide-react';
import { SECTION_LABELS } from '@/app/_constants/defaults';
import { useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import type { SectionKey } from '@/app/_types/theme';

export function SectionOrderList() {
  const { theme, activeTab, setActiveTab, reorderSections } = useTheme();
  const [draggedKey, setDraggedKey] = useState<SectionKey | null>(null);
  const [dropTargetKey, setDropTargetKey] = useState<SectionKey | null>(null);

  const isSectionDisabled = (key: SectionKey): boolean => {
    if (key === 'hero') return !theme.hero.enabled;
    if (key === 'featuredProducts') return !theme.featuredProducts.enabled;
    return false;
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

  const handleDragStart = (
    event: DragEvent<HTMLLIElement>,
    key: SectionKey
  ) => {
    setDraggedKey(key);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', key);
  };

  const handleDragOver = (event: DragEvent<HTMLLIElement>, key: SectionKey) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (draggedKey && draggedKey !== key) {
      setDropTargetKey(key);
    }
  };

  const handleDrop = (
    event: DragEvent<HTMLLIElement>,
    targetKey: SectionKey
  ) => {
    event.preventDefault();
    const sourceKey =
      draggedKey ?? (event.dataTransfer.getData('text/plain') as SectionKey);
    if (!sourceKey || sourceKey === targetKey) {
      setDraggedKey(null);
      setDropTargetKey(null);
      return;
    }

    const fromIndex = theme.sectionOrder.indexOf(sourceKey);
    const toIndex = theme.sectionOrder.indexOf(targetKey);
    if (fromIndex !== -1 && toIndex !== -1) {
      moveSection(fromIndex, toIndex);
    }
    setDraggedKey(null);
    setDropTargetKey(null);
  };

  return (
    <div className="border-t border-studio-border bg-studio-surface-subtle px-4 py-3">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-studio-text-muted">
          Section order
        </h3>
        <span className="text-[11px] text-studio-text-muted">Drag to sort</span>
      </div>

      <ul className="space-y-1">
        {theme.sectionOrder.map((key, index) => {
          const disabled = isSectionDisabled(key);
          const isActive = activeTab === key;
          const isDropTarget = dropTargetKey === key && draggedKey !== key;

          return (
            <li
              key={key}
              draggable
              onDragStart={(event) => handleDragStart(event, key)}
              onDragOver={(event) => handleDragOver(event, key)}
              onDragLeave={() => setDropTargetKey(null)}
              onDrop={(event) => handleDrop(event, key)}
              onDragEnd={() => {
                setDraggedKey(null);
                setDropTargetKey(null);
              }}
              className={cn(
                'flex items-center gap-1.5 rounded-md border bg-studio-surface px-2 py-1.5 text-xs transition-all',
                isActive
                  ? 'border-zinc-900 text-studio-text'
                  : 'border-studio-border text-studio-text hover:border-studio-border-strong',
                draggedKey === key && 'opacity-45',
                isDropTarget && 'ring-2 ring-zinc-900/25 border-zinc-900'
              )}
            >
              <span
                className="cursor-grab text-zinc-400 active:cursor-grabbing"
                title="Drag to reorder"
              >
                <GripVertical className="h-3.5 w-3.5" />
              </span>

              <button
                type="button"
                onClick={() => setActiveTab(key)}
                className="flex flex-1 items-center gap-1.5 text-left font-medium cursor-pointer"
              >
                <span className={cn(disabled && 'text-studio-text-muted line-through')}>
                  {SECTION_LABELS[key]}
                </span>
                {disabled && (
                  <EyeOff
                    className="h-3 w-3 text-studio-text-muted"
                    aria-label="Hidden"
                  />
                )}
              </button>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveSection(index, index - 1)}
                  aria-label={`Move ${SECTION_LABELS[key]} up`}
                  className="rounded p-0.5 text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text disabled:opacity-25 cursor-pointer"
                >
                  <ArrowUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  disabled={index === theme.sectionOrder.length - 1}
                  onClick={() => moveSection(index, index + 1)}
                  aria-label={`Move ${SECTION_LABELS[key]} down`}
                  className="rounded p-0.5 text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text disabled:opacity-25 cursor-pointer"
                >
                  <ArrowDown className="h-3 w-3" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
