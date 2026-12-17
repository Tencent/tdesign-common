import type { TDesignPreflightOptions } from '../types.js';
import { compact } from 'es-toolkit';
import { isObject } from 'es-toolkit/compat';

const STATIC_DARK_SELECTORS: Partial<Record<string, string>> = {
  class: '.dark',
  media: '@media (prefers-color-scheme: dark)',
};

export function getDarkSelector(options: Required<TDesignPreflightOptions>): string | undefined {
  const { dark } = options;
  if (typeof dark === 'string') return STATIC_DARK_SELECTORS[dark];
  if (!isObject(dark)) return undefined;
  if (!Array.isArray(dark.dark)) return dark.dark;
  const selectors = compact(dark.dark);
  return selectors.length > 0 ? selectors.join(', ') : undefined;
}
