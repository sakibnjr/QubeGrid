import { DEFAULT_THEME } from '@/app/_constants/defaults';
import type { SectionKey, ThemeConfig } from '@/app/_types/theme';

const STORAGE_KEY = 'qubegrid:theme:v1';

const VALID_SECTIONS: SectionKey[] = [
  'header',
  'hero',
  'featuredProducts',
  'footer',
];

function isValidSectionOrder(order: unknown): order is SectionKey[] {
  if (!Array.isArray(order) || order.length !== VALID_SECTIONS.length) {
    return false;
  }
  return VALID_SECTIONS.every((section) => order.includes(section));
}

export function loadStoredTheme(): ThemeConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
    if (!parsed || typeof parsed !== 'object') return null;

    return {
      general: { ...DEFAULT_THEME.general, ...parsed.general },
      header: { ...DEFAULT_THEME.header, ...parsed.header },
      hero: { ...DEFAULT_THEME.hero, ...parsed.hero },
      featuredProducts: {
        ...DEFAULT_THEME.featuredProducts,
        ...parsed.featuredProducts,
      },
      footer: { ...DEFAULT_THEME.footer, ...parsed.footer },
      sectionOrder: isValidSectionOrder(parsed.sectionOrder)
        ? parsed.sectionOrder
        : DEFAULT_THEME.sectionOrder,
    };
  } catch {
    return null;
  }
}

export function saveStoredTheme(config: ThemeConfig): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function clearStoredTheme(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access failures in restricted environments
  }
}
