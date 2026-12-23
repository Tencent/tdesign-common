import { describe, expect, it } from 'vitest';
import { resolveAlertActionsPlacement } from './alert';

describe('resolveAlertActionsPlacement', () => {
  it('defaults to end when called with nothing', () => {
    expect(resolveAlertActionsPlacement()).toBe('end');
  });

  it('defaults to end when either width is missing or unusable', () => {
    expect(resolveAlertActionsPlacement({ containerWidth: 900 })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: 600 })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: null, containerWidth: 900 })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: 600, containerWidth: null })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: Number.NaN, containerWidth: 900 })).toBe('end');
    expect(
      resolveAlertActionsPlacement({
        actionsWidth: 600,
        containerWidth: Number.POSITIVE_INFINITY,
      })
    ).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: 0, containerWidth: 0 })).toBe('end');
  });

  it('folds when actions exceed a third of the content width', () => {
    expect(resolveAlertActionsPlacement({ actionsWidth: 240, containerWidth: 300 })).toBe('bottom');
    expect(resolveAlertActionsPlacement({ actionsWidth: 301, containerWidth: 900 })).toBe('bottom');
  });

  it('keeps end at or below the third threshold', () => {
    expect(resolveAlertActionsPlacement({ actionsWidth: 299, containerWidth: 900 })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: 300, containerWidth: 900 })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: 96, containerWidth: 1200 })).toBe('end');
  });

  it('uses a divisor of 3 by default and accepts an override', () => {
    const containerWidth = 1024;
    const threshold = containerWidth / 3;
    expect(resolveAlertActionsPlacement({ actionsWidth: threshold, containerWidth })).toBe('end');
    expect(resolveAlertActionsPlacement({ actionsWidth: threshold + 0.5, containerWidth })).toBe('bottom');
    expect(resolveAlertActionsPlacement({ actionsWidth: 500, containerWidth: 900 }, 2)).toBe('bottom');
  });
});
