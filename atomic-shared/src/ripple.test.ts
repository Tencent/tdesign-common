import { afterEach, describe, expect, it, vi } from 'vitest';
import { createRipple, getRippleColor } from './ripple';

describe('getRippleColor', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns fixedRippleColor when provided', () => {
    const el = document.createElement('button');
    expect(getRippleColor(el, 'rgb(1, 2, 3)')).toBe('rgb(1, 2, 3)');
  });

  it('reads --td-ripple-color from computed style', () => {
    const el = document.createElement('button');
    const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: (name: string) => (name === '--td-ripple-color' ? 'rgba(255, 0, 0, 0.5)' : ''),
    } as CSSStyleDeclaration);
    expect(getRippleColor(el)).toBe('rgba(255, 0, 0, 0.5)');
    expect(getComputedStyleSpy).toHaveBeenCalledWith(el);
  });

  it('falls back to the default color when CSS variable is empty', () => {
    const el = document.createElement('button');
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: () => '',
    } as unknown as CSSStyleDeclaration);
    expect(getRippleColor(el)).toBe('rgba(0, 0, 0, 0.35)');
  });

  it('falls back to the default color for non-Element values', () => {
    expect(getRippleColor({} as HTMLElement)).toBe('rgba(0, 0, 0, 0.35)');
  });
});

describe('createRipple', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('is a no-op when document is unavailable', () => {
    const el = document.createElement('button');
    vi.stubGlobal('document', undefined);
    const cleanup = createRipple(el);
    expect(() => cleanup()).not.toThrow();
    vi.unstubAllGlobals();
  });

  it('creates a ripple on left pointerdown and removes it after pointerup', () => {
    vi.useFakeTimers();
    const el = document.createElement('button');
    document.body.appendChild(el);
    const cleanup = createRipple(el);

    el.dispatchEvent(new MouseEvent('pointerdown', { button: 0, bubbles: true }));
    const container = el.querySelector('[data-slot="ripple"]');
    const inner = el.querySelector('[data-slot="ripple-inner"]');
    expect(container).not.toBeNull();
    expect(inner).not.toBeNull();
    expect(el.style.position).toBe('relative');
    expect(el.style.isolation).toBe('isolate');

    el.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    vi.advanceTimersByTime(700);
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();

    cleanup();
    expect(el.style.position).toBe('');
    expect(el.style.isolation).toBe('');
  });

  it('ignores non-left buttons and disabled hosts', () => {
    vi.useFakeTimers();
    const el = document.createElement('button');
    document.body.appendChild(el);
    const cleanup = createRipple(el);

    el.dispatchEvent(new MouseEvent('pointerdown', { button: 2, bubbles: true }));
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();

    el.disabled = true;
    el.dispatchEvent(new MouseEvent('pointerdown', { button: 0, bubbles: true }));
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();

    cleanup();
  });

  it('respects prefers-reduced-motion', () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    const el = document.createElement('button');
    document.body.appendChild(el);
    const cleanup = createRipple(el);

    el.dispatchEvent(new MouseEvent('pointerdown', { button: 0, bubbles: true }));
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();

    cleanup();
  });

  it('removes listeners and active ripples on cleanup', () => {
    vi.useFakeTimers();
    const el = document.createElement('button');
    document.body.appendChild(el);
    const cleanup = createRipple(el);

    el.dispatchEvent(new MouseEvent('pointerdown', { button: 0, bubbles: true }));
    expect(el.querySelector('[data-slot="ripple"]')).not.toBeNull();

    cleanup();
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();
    expect(el.style.position).toBe('');
    expect(el.style.isolation).toBe('');

    el.dispatchEvent(new MouseEvent('pointerdown', { button: 0, bubbles: true }));
    expect(el.querySelector('[data-slot="ripple"]')).toBeNull();
  });
});
