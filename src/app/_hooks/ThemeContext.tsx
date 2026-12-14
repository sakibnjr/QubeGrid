'use client';

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useThemeHistory } from '@/app/_hooks/useThemeHistory';
import type {
  PreviewMode,
  SectionKey,
  TabKey,
  ThemeConfig,
} from '@/app/_types/theme';

interface ThemeContextValue {
  theme: ThemeConfig;
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
  previewMode: PreviewMode;
  setPreviewMode: (mode: PreviewMode) => void;
  canUndo: boolean;
  canRedo: boolean;
  hasUnsavedChanges: boolean;
  isModifiedFromDefault: boolean;
  updateField: (section: TabKey, field: string, value: unknown) => void;
  reorderSections: (order: SectionKey[]) => void;
  undo: () => void;
  redo: () => void;
  save: () => boolean;
  discardChanges: () => void;
  resetToDefaults: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const history = useThemeHistory();
  const [activeTab, setActiveTab] = useState<TabKey>('general');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');

  return (
    <ThemeContext.Provider
      value={{
        ...history,
        activeTab,
        setActiveTab,
        previewMode,
        setPreviewMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
