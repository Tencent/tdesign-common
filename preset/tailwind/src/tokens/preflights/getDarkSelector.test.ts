import { describe, expect, it } from 'vitest';
import { getDarkSelector } from './getDarkSelector';

describe('getDarkSelector', () => {
  it('should preserve every selector in a dark selector array', () => {
    expect(
      getDarkSelector({
        dark: {
          dark: ['.dark', '[data-theme="dark"]'],
        },
      })
    ).toBe('.dark, [data-theme="dark"]');
  });
});
