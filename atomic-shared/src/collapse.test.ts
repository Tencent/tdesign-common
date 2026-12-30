import { describe, expect, it } from 'vitest';
import { toLegacyValue, toPrimitiveValue } from './components/collapse';

describe('toLegacyValue', () => {
  it('returns empty array for undefined, empty string and empty array', () => {
    expect(toLegacyValue(undefined, 'single')).toEqual([]);
    expect(toLegacyValue(undefined, 'multiple')).toEqual([]);
    expect(toLegacyValue('', 'single')).toEqual([]);
    expect(toLegacyValue('', 'multiple')).toEqual([]);
    expect(toLegacyValue([], 'single')).toEqual([]);
    expect(toLegacyValue([], 'multiple')).toEqual([]);
  });

  it('wraps a string into a single-element array in single mode', () => {
    expect(toLegacyValue('a', 'single')).toEqual(['a']);
  });

  it('returns the array as-is in multiple mode', () => {
    expect(toLegacyValue(['a', 'b'], 'multiple')).toEqual(['a', 'b']);
  });

  it('out-of-range combinations: single mode wraps the value as-is', () => {
    expect(toLegacyValue(['a', 'b'], 'single')).toEqual([['a', 'b']]);
  });

  it('out-of-range combinations: multiple mode with a bare string returns it as-is', () => {
    expect(toLegacyValue('a' as string | string[], 'multiple')).toBe('a');
  });
});

describe('toPrimitiveValue', () => {
  it('returns empty string for an empty array in single mode', () => {
    expect(toPrimitiveValue([], 'single')).toBe('');
  });

  it('returns the first element in single mode', () => {
    expect(toPrimitiveValue(['a'], 'single')).toBe('a');
    expect(toPrimitiveValue(['a', 'b'], 'single')).toBe('a');
  });

  it('returns the array as-is in multiple mode', () => {
    expect(toPrimitiveValue(['a', 'b'], 'multiple')).toEqual(['a', 'b']);
    expect(toPrimitiveValue([], 'multiple')).toEqual([]);
  });
});
