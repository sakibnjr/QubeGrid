'use client';

import { useEffect, useReducer, useRef } from 'react';
import { DEFAULT_THEME } from '@/app/_constants/defaults';
import {
  clearStoredTheme,
  loadStoredTheme,
  saveStoredTheme,
} from '@/app/_lib/storage';
import type { SectionKey, TabKey, ThemeConfig } from '@/app/_types/theme';

const MAX_HISTORY = 50;

interface ThemeHistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  savedSnapshot: ThemeConfig;
}

type ThemeAction =
  | { type: 'HYDRATE'; payload: ThemeConfig }
  | {
      type: 'UPDATE_FIELD';
      section: TabKey;
      field: string;
      value: unknown;
    }
  | { type: 'REORDER_SECTIONS'; order: SectionKey[] }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'MARK_SAVED' }
  | { type: 'DISCARD_CHANGES' }
  | { type: 'RESET_DEFAULTS' };

function pushHistory(
  state: ThemeHistoryState,
  nextPresent: ThemeConfig
): ThemeHistoryState {
  const past = [...state.past, state.present].slice(-MAX_HISTORY);
  return {
    ...state,
    past,
    present: nextPresent,
    future: [],
  };
}

function themeReducer(
  state: ThemeHistoryState,
  action: ThemeAction
): ThemeHistoryState {
  switch (action.type) {
    case 'HYDRATE':
      return {
        past: [],
        present: action.payload,
        future: [],
        savedSnapshot: action.payload,
      };

    case 'UPDATE_FIELD': {
      const currentSection = state.present[action.section];
      if (
        (currentSection as unknown as Record<string, unknown>)[action.field] ===
        action.value
      ) {
        return state;
      }

      const nextPresent: ThemeConfig = {
        ...state.present,
        [action.section]: {
          ...currentSection,
          [action.field]: action.value,
        },
      };

      return pushHistory(state, nextPresent);
    }

    case 'REORDER_SECTIONS': {
      const sameOrder = action.order.every(
        (key, idx) => key === state.present.sectionOrder[idx]
      );
      if (sameOrder) return state;

      return pushHistory(state, {
        ...state.present,
        sectionOrder: action.order,
      });
    }

    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future].slice(0, MAX_HISTORY),
      };
    }

    case 'REDO': {
      if (state.future.length === 0) return state;
      const [next, ...rest] = state.future;
      return {
        ...state,
        past: [...state.past, state.present].slice(-MAX_HISTORY),
        present: next,
        future: rest,
      };
    }

    case 'MARK_SAVED':
      return {
        ...state,
        savedSnapshot: state.present,
      };

    case 'DISCARD_CHANGES':
      return {
        past: [],
        present: state.savedSnapshot,
        future: [],
        savedSnapshot: state.savedSnapshot,
      };

    case 'RESET_DEFAULTS':
      return {
        past: [],
        present: DEFAULT_THEME,
        future: [],
        savedSnapshot: DEFAULT_THEME,
      };

    default:
      return state;
  }
}

const initialState: ThemeHistoryState = {
  past: [],
  present: DEFAULT_THEME,
  future: [],
  savedSnapshot: DEFAULT_THEME,
};

export function useThemeHistory() {
  const [state, dispatch] = useReducer(themeReducer, initialState);
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    const stored = loadStoredTheme();
    if (stored) {
      dispatch({ type: 'HYDRATE', payload: stored });
    }
  }, []);

  const hasUnsavedChanges =
    JSON.stringify(state.present) !== JSON.stringify(state.savedSnapshot);

  const isModifiedFromDefault =
    JSON.stringify(state.present) !== JSON.stringify(DEFAULT_THEME);

  const updateField = (section: TabKey, field: string, value: unknown) => {
    dispatch({ type: 'UPDATE_FIELD', section, field, value });
  };

  const reorderSections = (order: SectionKey[]) => {
    dispatch({ type: 'REORDER_SECTIONS', order });
  };

  const undo = () => dispatch({ type: 'UNDO' });
  const redo = () => dispatch({ type: 'REDO' });

  const save = (): boolean => {
    const ok = saveStoredTheme(state.present);
    if (ok) {
      dispatch({ type: 'MARK_SAVED' });
    }
    return ok;
  };

  const discardChanges = () => {
    dispatch({ type: 'DISCARD_CHANGES' });
  };

  const resetToDefaults = () => {
    clearStoredTheme();
    dispatch({ type: 'RESET_DEFAULTS' });
  };

  return {
    theme: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    hasUnsavedChanges,
    isModifiedFromDefault,
    updateField,
    reorderSections,
    undo,
    redo,
    save,
    discardChanges,
    resetToDefaults,
  };
}
