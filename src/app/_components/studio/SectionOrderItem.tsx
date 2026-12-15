'use client';

import type { ComponentType, DragEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Eye,
  EyeOff,
  GripVertical,
} from 'lucide-react';
import { SECTION_LABELS } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';
import type { SectionKey } from '@/app/_types/theme';

interface SectionOrderItemProps {
  sectionKey: SectionKey;
  Icon: ComponentType<{ className?: string }>;
  summary: string;
  disabled: boolean;
  toggleable: boolean;
  isFirst: boolean;
  isLast: boolean;
  isDragging: boolean;
  isDropTarget: boolean;
  onSelect: () => void;
  onToggleVisibility: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDragStart: (event: DragEvent<HTMLLIElement>) => void;
  onDragOver: (event: DragEvent<HTMLLIElement>) => void;
  onDragLeave: () => void;
  onDrop: (event: DragEvent<HTMLLIElement>) => void;
  onDragEnd: () => void;
}

export function SectionOrderItem({
  sectionKey,
  Icon,
  summary,
  disabled,
  toggleable,
  isFirst,
  isLast,
  isDragging,
  isDropTarget,
  onSelect,
  onToggleVisibility,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
}: SectionOrderItemProps) {
  const label = SECTION_LABELS[sectionKey];

  return (
    <li
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={cn(
        'group flex items-center gap-2 rounded-lg border bg-studio-surface p-2.5 transition-all',
        disabled
          ? 'border-dashed border-studio-border bg-studio-surface-subtle/70'
          : 'border-studio-border hover:border-studio-border-strong',
        isDragging && 'opacity-45',
        isDropTarget && 'ring-2 ring-zinc-900/20 border-zinc-900'
      )}
    >
      <span
        className="cursor-grab text-zinc-400 hover:text-zinc-600 active:cursor-grabbing"
        title="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </span>

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-700">
        <Icon className="h-4 w-4" />
      </div>

      <button
        type="button"
        onClick={onSelect}
        className="min-w-0 flex-1 text-left cursor-pointer"
      >
        <p
          className={cn(
            'truncate text-xs font-medium text-studio-text',
            disabled && 'text-studio-text-muted line-through'
          )}
        >
          {label}
        </p>
        <p className="truncate text-[11px] text-studio-text-muted">{summary}</p>
      </button>

      <div className="flex items-center gap-0.5">
        {toggleable && (
          <button
            type="button"
            onClick={onToggleVisibility}
            title={disabled ? 'Show section' : 'Hide section'}
            aria-label={disabled ? `Show ${label}` : `Hide ${label}`}
            className="rounded p-1 text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text cursor-pointer"
          >
            {disabled ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        <button
          type="button"
          disabled={isFirst}
          onClick={onMoveUp}
          aria-label={`Move ${label} up`}
          className="rounded p-1 text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text disabled:opacity-25 cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={isLast}
          onClick={onMoveDown}
          aria-label={`Move ${label} down`}
          className="rounded p-1 text-studio-text-muted hover:bg-zinc-100 hover:text-studio-text disabled:opacity-25 cursor-pointer"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onSelect}
          title={`Edit ${label}`}
          aria-label={`Edit ${label}`}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-studio-text cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </li>
  );
}
