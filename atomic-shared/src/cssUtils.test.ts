import { describe, expect, it } from 'vitest';
import { cx } from './cssUtils';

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
