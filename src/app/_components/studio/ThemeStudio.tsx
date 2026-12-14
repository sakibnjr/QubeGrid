'use client';

import { useEffect, useState } from 'react';
import { Eye, SlidersHorizontal } from 'lucide-react';
import { PreviewCanvas } from '@/app/_components/preview/PreviewCanvas';
import { CustomizationSidebar } from '@/app/_components/studio/CustomizationSidebar';
import { StudioToolbar } from '@/app/_components/studio/StudioToolbar';
import { ThemeProvider, useTheme } from '@/app/_hooks/ThemeContext';
import { cn } from '@/app/_lib/cn';
import { ConfirmDialog } from '@/app/_ui/ConfirmDialog';

type PendingDialog = 'discard' | 'reset' | null;
type MobilePane = 'editor' | 'preview';

function StudioWorkspace() {
  const { undo, redo, discardChanges, resetToDefaults } = useTheme();
  const [dialog, setDialog] = useState<PendingDialog>(null);
  const [mobilePane, setMobilePane] = useState<MobilePane>('editor');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isEditable) return;

      const isMod = event.metaKey || event.ctrlKey;
      if (!isMod) return;

      if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if (
        (event.key.toLowerCase() === 'z' && event.shiftKey) ||
        event.key.toLowerCase() === 'y'
      ) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const handleConfirm = () => {
    if (dialog === 'discard') {
      discardChanges();
    } else if (dialog === 'reset') {
      resetToDefaults();
    }
    setDialog(null);
  };

  return (
    <div className="flex h-full flex-col bg-studio-bg">
      <StudioToolbar
        onRequestDiscard={() => setDialog('discard')}
        onRequestReset={() => setDialog('reset')}
      />

      <div className="flex border-b border-studio-border bg-studio-surface p-1.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('editor')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium cursor-pointer',
            mobilePane === 'editor'
              ? 'bg-studio-accent text-studio-accent-fg'
              : 'text-studio-text-muted'
          )}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Customize
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium cursor-pointer',
            mobilePane === 'preview'
              ? 'bg-studio-accent text-studio-accent-fg'
              : 'text-studio-text-muted'
          )}
        >
          <Eye className="h-3.5 w-3.5" />
          Live Preview
        </button>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div
          className={cn(
            'h-full w-full lg:block lg:w-auto',
            mobilePane === 'editor' ? 'block' : 'hidden'
          )}
        >
          <CustomizationSidebar />
        </div>

        <main
          className={cn(
            'min-w-0 flex-1 overflow-hidden lg:block',
            mobilePane === 'preview' ? 'block' : 'hidden'
          )}
        >
          <PreviewCanvas />
        </main>
      </div>

      <ConfirmDialog
        open={dialog === 'discard'}
        title="Discard unsaved changes?"
        description="This will revert all unsaved edits back to your last saved theme configuration."
        confirmLabel="Discard changes"
        destructive
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      />

      <ConfirmDialog
        open={dialog === 'reset'}
        title="Reset to default theme?"
        description="This will clear your saved theme settings and restore the original storefront defaults."
        confirmLabel="Reset defaults"
        destructive
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      />
    </div>
  );
}

export function ThemeStudio() {
  return (
    <ThemeProvider>
      <StudioWorkspace />
    </ThemeProvider>
  );
}
