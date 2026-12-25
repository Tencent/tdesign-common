import { describe, expect, it } from 'vitest';
import { defaultDotColors, resolveTimelineLabelAlign } from './timeline';

describe('resolveTimelineLabelAlign', () => {
  it('defaults to left for vertical and top for horizontal', () => {
    expect(resolveTimelineLabelAlign(undefined, 'vertical')).toBe('left');
    expect(resolveTimelineLabelAlign(undefined, 'horizontal')).toBe('top');
  });

  it('keeps native alignments unchanged', () => {
    expect(resolveTimelineLabelAlign('left', 'vertical')).toBe('left');
    expect(resolveTimelineLabelAlign('right', 'vertical')).toBe('right');
    expect(resolveTimelineLabelAlign('top', 'horizontal')).toBe('top');
    expect(resolveTimelineLabelAlign('bottom', 'horizontal')).toBe('bottom');
  });

  it('remaps cross-axis alignments by side', () => {
    expect(resolveTimelineLabelAlign('top', 'vertical')).toBe('left');
    expect(resolveTimelineLabelAlign('bottom', 'vertical')).toBe('right');
    expect(resolveTimelineLabelAlign('left', 'horizontal')).toBe('top');
    expect(resolveTimelineLabelAlign('right', 'horizontal')).toBe('bottom');
  });

  it('passes through alternate regardless of layout', () => {
    expect(resolveTimelineLabelAlign('alternate', 'vertical')).toBe('alternate');
    expect(resolveTimelineLabelAlign('alternate', 'horizontal')).toBe('alternate');
  });
});

describe('defaultDotColors', () => {
  it('lists the five preset dot colors in order', () => {
    expect(defaultDotColors).toEqual(['primary', 'warning', 'error', 'default', 'success']);
  });
});
