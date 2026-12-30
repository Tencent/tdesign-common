import { describe, expect, it } from 'vitest';
import { isTdSpaceCustomSize, resolveTdSpaceSize, TdSpacePropsBase, TdSpaceResolvedSize } from './space';

describe('isTdSpaceCustomSize', () => {
  it('returns true for number and tuple array sizes', () => {
    expect(isTdSpaceCustomSize(16)).toBe(true);
    expect(isTdSpaceCustomSize(0)).toBe(true);
    expect(isTdSpaceCustomSize([16, 24])).toBe(true);
  });

  it('returns false for preset and undefined sizes', () => {
    expect(isTdSpaceCustomSize('small')).toBe(false);
    expect(isTdSpaceCustomSize('medium')).toBe(false);
    expect(isTdSpaceCustomSize('large')).toBe(false);
    expect(isTdSpaceCustomSize(undefined)).toBe(false);
  });
});

describe('resolveTdSpaceSize', () => {
  it('defaults to [16, 16] when size is omitted', () => {
    expect(resolveTdSpaceSize()).toEqual([16, 16]);
  });

  it('resolves preset sizes', () => {
    expect(resolveTdSpaceSize('small')).toEqual([8, 8]);
    expect(resolveTdSpaceSize('medium')).toEqual([16, 16]);
    expect(resolveTdSpaceSize('large')).toEqual([24, 24]);
  });

  it('resolves numeric size to both axes', () => {
    expect(resolveTdSpaceSize(32)).toEqual([32, 32]);
    expect(resolveTdSpaceSize(0)).toEqual([0, 0]);
  });

  it('passes through [row, column] arrays unchanged', () => {
    const input: TdSpaceResolvedSize = [12, 20];
    expect(resolveTdSpaceSize(input)).toEqual([12, 20]);
    expect(resolveTdSpaceSize(input)).toBe(input);
  });

  it('falls back to medium for unknown values', () => {
    expect(resolveTdSpaceSize('huge' as TdSpacePropsBase['size'])).toEqual([16, 16]);
  });
});
