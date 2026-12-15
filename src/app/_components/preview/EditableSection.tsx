'use client';

import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, EyeOff } from 'lucide-react';
import { SECTION_LABELS } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';
import type { SectionKey } from '@/app/_types/theme';

interface EditableSectionProps {
  sectionKey: SectionKey;
  isSelected: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  canHide: boolean;
  onSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onHide: () => void;
  children: ReactNode;
}

export function EditableSection({
  sectionKey,
  isSelected,
  canMoveUp,
  canMoveDown,
  canHide,
  onSelect,
  onMoveUp,
  onMoveDown,
  onHide,
  children,
}: EditableSectionProps) {
  const label = SECTION_LABELS[sectionKey];

  return (
    <div
      onClick={onSelect}
      className={cn(
        'group/section relative cursor-pointer transition-shadow',
        isSelected
          ? 'ring-2 ring-inset ring-zinc-900/60'
          : 'hover:ring-2 hover:ring-inset hover:ring-zinc-900/25'
      )}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={cn(
          'pointer-events-none absolute left-2.5 top-2.5 z-20 flex items-center gap-0.5 rounded-md bg-zinc-900/90 px-2 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-xs transition-opacity',
          isSelected
            ? 'pointer-events-auto opacity-100'
            : 'opacity-0 group-hover/section:pointer-events-auto group-hover/section:opacity-100'
        )}
      >
        <button
          type="button"
          onClick={onSelect}
          className="pr-1.5 text-left tracking-tight cursor-pointer"
        >
          {label}
        </button>

        <span className="h-3 w-px bg-white/20" />

        <button
          type="button"
          disabled={!canMoveUp}
          onClick={onMoveUp}
          title={`Move ${label} up`}
          aria-label={`Move ${label} up`}
          className="rounded p-0.5 text-zinc-200 hover:bg-white/15 hover:text-white disabled:opacity-30 cursor-pointer"
        >
          <ArrowUp className="h-3 w-3" />
        </button>

        <button
          type="button"
          disabled={!canMoveDown}
          onClick={onMoveDown}
          title={`Move ${label} down`}
          aria-label={`Move ${label} down`}
          className="rounded p-0.5 text-zinc-200 hover:bg-white/15 hover:text-white disabled:opacity-30 cursor-pointer"
        >
          <ArrowDown className="h-3 w-3" />
        </button>

        {canHide && (
          <button
            type="button"
            onClick={onHide}
            title={`Hide ${label}`}
            aria-label={`Hide ${label}`}
            className="rounded p-0.5 text-zinc-200 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <EyeOff className="h-3 w-3" />
          </button>
        )}
      </div>

      {children}
    </div>
  );
}
