/**
 * Parse a CSS color string into RGB components.
 * Supports hex (#RGB, #RRGGBB), rgb(), rgba() formats.
 *
 * @returns `{ r, g, b }` in 0–255 range, or `null` if parsing fails
 */
export function parseColorToRgb(color: string): { r: number; g: number; b: number } | null {
  const hex = color.startsWith('#') ? color.slice(1) : null;
  if (hex && (hex.length === 3 || hex.length === 6)) {
    return {
      r: parseInt(hex.length === 3 ? hex[0] + hex[0] : hex.slice(0, 2), 16),
      g: parseInt(hex.length === 3 ? hex[1] + hex[1] : hex.slice(2, 4), 16),
      b: parseInt(hex.length === 3 ? hex[2] + hex[2] : hex.slice(4, 6), 16),
    };
  }
  // rgb(r, g, b) / rgba(r, g, b, a) format
  const rgbMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (rgbMatch) {
    return { r: Number(rgbMatch[1]), g: Number(rgbMatch[2]), b: Number(rgbMatch[3]) };
  }
  return null;
}

/**
 * Convert a numeric value into a CSS string with `px`; strings are returned as-is.
 */
export function normalizeUnit(val: string | number): string {
  return typeof val === 'number' ? `${val}px` : val;
}

// eslint-disable-next-line no-use-before-define
export type ClassArray = ClassValue[];
export type ClassDictionary = Record<string, any>;
export type ClassValue = ClassArray | ClassDictionary | string | number | bigint | null | boolean | undefined;

/**
 * Joins CSS class names, filtering out falsy values.
 * Accepts variadic args or a single array (or mix of both).
 * Use in UnoCSS / Tailwind v4 components (no tailwind-merge needed).
 */
export function cx(...classes: (ClassValue | ClassValue[])[]): string {
  return classes.flat().filter(Boolean).join(' ');
}

/**
 * Checks whether a value is a string.
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}
