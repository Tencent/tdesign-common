import { afterEach, describe, expect, it, vi } from 'vitest';
import { getFormatValue } from '../../../js/statistic/utils';

describe('getFormatValue', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ['de-DE', '_', '1_234,50'],
    ['fr-FR', '', '1234,50'],
    ['en-US', '$&', '1$&234.50'],
  ])('only replaces the grouping symbol for %s', (locale, separator, expected) => {
    const NativeNumberFormat = Intl.NumberFormat;
    vi.spyOn(Intl, 'NumberFormat').mockImplementation((_, options) => new NativeNumberFormat(locale, options));
    expect(getFormatValue(1234.5, 2, separator)).toBe(expected);
  });
});
