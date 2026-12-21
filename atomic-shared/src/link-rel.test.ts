import { describe, expect, it } from 'vitest';
import { mergeRelForTargetBlank } from './link-rel';

describe('mergeRelForTargetBlank', () => {
  it('returns rel as-is when target is not _blank', () => {
    expect(mergeRelForTargetBlank('_self', 'noopener')).toBe('noopener');
    expect(mergeRelForTargetBlank('_self', '')).toBeUndefined();
    expect(mergeRelForTargetBlank('_self')).toBeUndefined();
    expect(mergeRelForTargetBlank('_self', 'nofollow')).toBe('nofollow');
  });

  it('adds noopener noreferrer for target _blank', () => {
    expect(mergeRelForTargetBlank('_blank', '')).toBe('noopener noreferrer');
    expect(mergeRelForTargetBlank('_blank')).toBe('noopener noreferrer');
    expect(mergeRelForTargetBlank('_blank', 'nofollow')).toBe('nofollow noopener noreferrer');
  });

  it('does not duplicate existing noopener', () => {
    expect(mergeRelForTargetBlank('_blank', 'noopener')).toBe('noopener noreferrer');
    expect(mergeRelForTargetBlank('_blank', 'noopener noreferrer')).toBe('noopener noreferrer');
  });

  it('fills in missing noreferrer only', () => {
    expect(mergeRelForTargetBlank('_blank', 'noopener nofollow')).toBe('noopener nofollow noreferrer');
    expect(mergeRelForTargetBlank('_blank', 'noreferrer')).toBe('noreferrer noopener');
  });
});
