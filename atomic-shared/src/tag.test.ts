import { describe, expect, it } from 'vitest';
import { normalizeUnit, parseColorToRgb } from './cssUtils';
import { getTagColorStyle, getTagColorVars } from './tag';

describe('parseColorToRgb', () => {
  it('parses hex3, hex6, rgb and rgba colors', () => {
    expect(parseColorToRgb('#0f8')).toEqual({ r: 0, g: 255, b: 136 });
    expect(parseColorToRgb('#0052d9')).toEqual({ r: 0, g: 82, b: 217 });
    expect(parseColorToRgb('rgb(1, 2, 3)')).toEqual({ r: 1, g: 2, b: 3 });
    expect(parseColorToRgb('rgba(255, 255, 255, 0.5)')).toEqual({ r: 255, g: 255, b: 255 });
  });

  it('returns null for unsupported colors', () => {
    expect(parseColorToRgb('not-a-color')).toBeNull();
    expect(parseColorToRgb('#12345')).toBeNull();
  });
});

describe('normalizeUnit', () => {
  it('appends px to numbers, including zero', () => {
    expect(normalizeUnit(12)).toBe('12px');
    expect(normalizeUnit(0)).toBe('0px');
  });

  it('returns strings as-is', () => {
    expect(normalizeUnit('12px')).toBe('12px');
    expect(normalizeUnit('1rem')).toBe('1rem');
    expect(normalizeUnit('auto')).toBe('auto');
  });
});

describe('getTagColorVars', () => {
  it('parses hex3 colors', () => {
    expect(getTagColorVars('#fff')).toEqual({
      '--td-tag-color': '#fff',
      '--td-tag-color-light': 'rgba(255, 255, 255, 0.1)',
      '--td-tag-color-contrast': 'black',
    });
  });

  it('parses hex6 colors', () => {
    expect(getTagColorVars('#0052d9')).toEqual({
      '--td-tag-color': '#0052d9',
      '--td-tag-color-light': 'rgba(0, 82, 217, 0.1)',
      '--td-tag-color-contrast': 'white',
    });
  });

  it('parses rgb colors', () => {
    expect(getTagColorVars('rgb(0, 0, 0)')).toEqual({
      '--td-tag-color': 'rgb(0, 0, 0)',
      '--td-tag-color-light': 'rgba(0, 0, 0, 0.1)',
      '--td-tag-color-contrast': 'white',
    });
  });

  it('parses rgba colors', () => {
    expect(getTagColorVars('rgba(255, 255, 255, 0.5)')).toEqual({
      '--td-tag-color': 'rgba(255, 255, 255, 0.5)',
      '--td-tag-color-light': 'rgba(255, 255, 255, 0.1)',
      '--td-tag-color-contrast': 'black',
    });
  });

  it('uses relative luminance for contrast and matches tinycolor thresholds', () => {
    expect(getTagColorVars('#808080')?.['--td-tag-color-contrast']).toBe('white');
    expect(getTagColorVars('#bbbbbb')?.['--td-tag-color-contrast']).toBe('white');
    expect(getTagColorVars('#cccccc')?.['--td-tag-color-contrast']).toBe('black');
  });

  it('falls back to rgba(0, 0, 0, 0.1) and white contrast for invalid colors', () => {
    expect(getTagColorVars('not-a-color')).toEqual({
      '--td-tag-color': 'not-a-color',
      '--td-tag-color-light': 'rgba(0, 0, 0, 0.1)',
      '--td-tag-color-contrast': 'white',
    });
  });

  it('returns undefined for empty input', () => {
    expect(getTagColorVars('')).toBeUndefined();
  });
});

describe('getTagColorStyle', () => {
  const baseVars = {
    '--td-tag-color': '#0052d9',
    '--td-tag-color-light': 'rgba(0, 82, 217, 0.1)',
    '--td-tag-color-contrast': 'white',
  };

  it('defaults to dark variant', () => {
    expect(getTagColorStyle('#0052d9')).toEqual({
      ...baseVars,
      backgroundColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color-contrast)',
    });
  });

  it('maps dark variant', () => {
    expect(getTagColorStyle('#0052d9', 'dark')).toEqual({
      ...baseVars,
      backgroundColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color-contrast)',
    });
  });

  it('maps light variant', () => {
    expect(getTagColorStyle('#0052d9', 'light')).toEqual({
      ...baseVars,
      backgroundColor: 'var(--td-tag-color-light)',
      color: 'var(--td-tag-color)',
    });
  });

  it('maps outline variant without background override', () => {
    expect(getTagColorStyle('#0052d9', 'outline')).toEqual({
      ...baseVars,
      borderColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color)',
    });
  });

  it('maps light-outline variant', () => {
    expect(getTagColorStyle('#0052d9', 'light-outline')).toEqual({
      ...baseVars,
      backgroundColor: 'var(--td-tag-color-light)',
      borderColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color)',
    });
  });

  it('returns undefined for empty or missing colors', () => {
    expect(getTagColorStyle('')).toBeUndefined();
    expect(getTagColorStyle(undefined)).toBeUndefined();
  });
});
