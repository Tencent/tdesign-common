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
