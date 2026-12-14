'use client';

import { useState } from 'react';
import {
  Check,
  Monitor,
  Redo2,
  RotateCcw,
  Save,
  Smartphone,
  Undo2,
} from 'lucide-react';
import { useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import { Button } from '@/app/_ui/Button';

interface StudioToolbarProps {
  onRequestDiscard: () => void;
  onRequestReset: () => void;
}

export function StudioToolbar({
  onRequestDiscard,
  onRequestReset,
}: StudioToolbarProps) {
  const {
    theme,
    previewMode,
    setPreviewMode,
    canUndo,
    canRedo,
    hasUnsavedChanges,
    isModifiedFromDefault,
    undo,
    redo,
    save,
  } = useTheme();

  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    const ok = save();
    if (ok) {
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 1800);
    }
  };

  return (
    <header className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-studio-border bg-studio-surface px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-studio-accent text-xs font-bold tracking-tight text-studio-accent-fg">
          Q
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-semibold text-studio-text">
              {theme.general.storeName || 'Untitled Store'}
            </span>
            {hasUnsavedChanges ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 border border-amber-200/80">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Unsaved
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-studio-text-muted">
                Saved
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Preview viewport"
        className="hidden sm:flex items-center rounded-lg border border-studio-border bg-studio-surface-subtle p-0.5"
      >
        <button
          type="button"
          onClick={() => setPreviewMode('desktop')}
          aria-pressed={previewMode === 'desktop'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer',
            previewMode === 'desktop'
              ? 'bg-studio-surface text-studio-text shadow-2xs'
              : 'text-studio-text-muted hover:text-studio-text'
          )}
        >
          <Monitor className="h-3.5 w-3.5" />
          <span>Desktop</span>
        </button>
        <button
          type="button"
          onClick={() => setPreviewMode('mobile')}
          aria-pressed={previewMode === 'mobile'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer',
            previewMode === 'mobile'
              ? 'bg-studio-surface text-studio-text shadow-2xs'
              : 'text-studio-text-muted hover:text-studio-text'
          )}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>Mobile</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="flex items-center border-r border-studio-border pr-1.5 mr-0.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Shift+Z)"
            aria-label="Redo"
          >
            <Redo2 className="h-4 w-4" />
          </Button>
        </div>

        {hasUnsavedChanges && (
          <Button variant="secondary" size="sm" onClick={onRequestDiscard}>
            Discard
          </Button>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={onRequestReset}
          disabled={!isModifiedFromDefault}
          title="Reset to default theme"
          className="hidden md:inline-flex"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </Button>

        <Button
          variant="primary"
          size="sm"
          onClick={handleSave}
          disabled={!hasUnsavedChanges && !justSaved}
        >
          {justSaved ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Saved
            </>
          ) : (
            <>
              <Save className="h-3.5 w-3.5" />
              Save
            </>
          )}
        </Button>
      </div>
    </header>
  );
}
