import { describe, expect, it } from 'vitest';
import { isCustomAvatarSize } from './avatar';

describe('isCustomAvatarSize', () => {
  it('treats standard preset sizes as non-custom', () => {
    expect(isCustomAvatarSize('small')).toBe(false);
    expect(isCustomAvatarSize('medium')).toBe(false);
    expect(isCustomAvatarSize('large')).toBe(false);
  });

  it('treats custom px or numeric sizes as custom', () => {
    expect(isCustomAvatarSize('24px')).toBe(true);
    expect(isCustomAvatarSize('40')).toBe(true);
  });
});
