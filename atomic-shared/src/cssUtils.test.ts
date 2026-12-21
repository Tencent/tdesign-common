import { describe, expect, it } from 'vitest';
import { cx, isString } from './cssUtils';

describe('cx', () => {
  it('joins strings, numbers and skips falsy values', () => {
    expect(cx('a', 1, null, undefined, false, true, 0, 'b')).toBe('a 1 true b');
  });

  it('accepts arrays and nested arrays', () => {
    expect(cx(['a', 'b'])).toBe('a b');
    expect(cx('a', ['b', null, ['c']], false, ['d'])).toBe('a b c d');
  });

  it('returns an empty string when nothing is truthy', () => {
    expect(cx()).toBe('');
    expect(cx(null, undefined, false, '')).toBe('');
  });
});

describe('isString', () => {
  it('returns true for strings', () => {
    expect(isString('')).toBe(true);
    expect(isString('abc')).toBe(true);
  });

  it('returns false for non-strings', () => {
    expect(isString(1)).toBe(false);
    expect(isString(null)).toBe(false);
    expect(isString(undefined)).toBe(false);
    expect(isString({})).toBe(false);
    expect(isString(['a'])).toBe(false);
    expect(isString(false)).toBe(false);
  });
});
