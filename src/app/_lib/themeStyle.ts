import type { CSSProperties } from 'react';
import { FONT_OPTIONS } from '@/app/_constants/defaults';
import type { GeneralSettings } from '@/app/_types/theme';

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function expandHex(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    return clean
      .split('')
      .map((char) => char + char)
      .join('');
  }
  return clean;
}

export function getContrastForeground(hex: string): string {
  if (!HEX_COLOR_RE.test(hex)) {
    return '#ffffff';
  }

  const full = expandHex(hex);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);

  // Relative luminance approximation (WCAG YIQ)
  const luminance = (r * 299 + g * 587 + b * 114) / 1000;
  return luminance >= 156 ? '#18181b' : '#ffffff';
}

export function hexToRgba(hex: string, alpha: number): string {
  if (!HEX_COLOR_RE.test(hex)) {
    return `rgba(24, 24, 27, ${alpha})`;
  }
  const full = expandHex(hex);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildStorefrontCssVars(general: GeneralSettings): CSSProperties {
  const fontOption =
    FONT_OPTIONS.find((item) => item.id === general.font) ?? FONT_OPTIONS[0];

  const primary = HEX_COLOR_RE.test(general.primaryColor)
    ? general.primaryColor
    : '#18181b';
  const secondary = HEX_COLOR_RE.test(general.secondaryColor)
    ? general.secondaryColor
    : '#d97706';

  return {
    '--store-primary': primary,
    '--store-primary-fg': getContrastForeground(primary),
    '--store-primary-soft': hexToRgba(primary, 0.1),
    '--store-secondary': secondary,
    '--store-secondary-fg': getContrastForeground(secondary),
    '--store-secondary-soft': hexToRgba(secondary, 0.12),
    '--store-font': `var(${fontOption.cssVariable}), ui-sans-serif, system-ui, sans-serif`,
  } as CSSProperties;
}

export function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  ) {
    return trimmed;
  }
  return '#';
}
