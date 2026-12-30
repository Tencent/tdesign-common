import { describe, expect, it } from 'vitest';
import { downloadImage, formatImages } from './image-viewer.js';
import {
  calcResetRotation,
  calculateTranslateOffset,
  mergeImageScale,
  zoomIn,
  zoomOut,
} from './image-viewer-transform.js';

describe('calcResetRotation', () => {
  it('returns 0 when already at 0', () => {
    expect(calcResetRotation(0)).toBe(0);
  });

  it('returns the remainder when within ±180', () => {
    expect(calcResetRotation(90)).toBe(90);
    expect(calcResetRotation(-90)).toBe(-90);
    expect(calcResetRotation(180)).toBe(180);
  });

  it('takes the shortest path when beyond ±180', () => {
    expect(calcResetRotation(270)).toBe(-90);
    expect(calcResetRotation(-270)).toBe(90);
  });

  it('handles full turns', () => {
    expect(calcResetRotation(360)).toBe(0);
    expect(calcResetRotation(720)).toBe(0);
    expect(calcResetRotation(-360)).toBe(0);
  });
});

describe('calculateTranslateOffset', () => {
  it('returns undefined without mouse offsets', () => {
    expect(calculateTranslateOffset(1, 2)).toBeUndefined();
    expect(calculateTranslateOffset(1, 2, { mouseOffsetX: 10 })).toBeUndefined();
  });

  it('keeps translate at zoom center', () => {
    const r = calculateTranslateOffset(1, 2, { mouseOffsetX: 100, mouseOffsetY: 0 });
    expect(r?.translateX).toBe(-100);
    expect(r?.translateY).toBe(0);
  });

  it('composes with current translate', () => {
    const r = calculateTranslateOffset(1, 2, {
      mouseOffsetX: 50,
      mouseOffsetY: 0,
      currentTranslate: { translateX: 10, translateY: 20 },
    });
    expect(r?.translateX).toBe(-30);
    expect(r?.translateY).toBe(40);
  });
});

describe('zoomIn / zoomOut', () => {
  it('returns new scale and optional translate', () => {
    const { newScale, zoomResult } = zoomIn(1, 0.2, 0.5, 2, { mouseOffsetX: 0, mouseOffsetY: 0 });
    expect(newScale).toBeCloseTo(1.2);
    expect(zoomResult.newTranslate).toEqual({ translateX: 0, translateY: 0 });
  });

  it('returns undefined translate without mouse offsets', () => {
    const { zoomResult } = zoomOut(1, 0.2, 0.5, 2);
    expect(zoomResult.newTranslate).toBeUndefined();
  });
});

describe('mergeImageScale', () => {
  it('fills defaults', () => {
    expect(mergeImageScale()).toEqual({ max: 2, min: 0.5, step: 0.2, defaultScale: 1 });
  });

  it('overrides partially', () => {
    expect(mergeImageScale({ max: 4 })).toEqual({ max: 4, min: 0.5, step: 0.2, defaultScale: 1 });
  });
});

describe('formatImages', () => {
  it('normalizes string entries', () => {
    expect(formatImages(['a.png'])).toEqual([{ mainImage: 'a.png', thumbnail: 'a.png', download: true }]);
  });

  it('keeps ImageInfo and defaults thumbnail to mainImage', () => {
    expect(formatImages([{ mainImage: 'a.png' }])).toEqual([
      { mainImage: 'a.png', thumbnail: 'a.png', download: true },
    ]);
    expect(formatImages([{ mainImage: 'a.png', thumbnail: 't.png', download: false }])).toEqual([
      { mainImage: 'a.png', thumbnail: 't.png', download: false },
    ]);
  });

  it('returns empty array for undefined', () => {
    expect(formatImages(undefined)).toEqual([]);
  });
});

describe('downloadImage', () => {
  it('is exported as a function', () => {
    expect(typeof downloadImage).toBe('function');
  });
});
