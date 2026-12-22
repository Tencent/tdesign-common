import { describe, expect, it, vi } from 'vitest';

import { createGeneralBackDispatcher } from '../../../js/utils/backDispatcher';

describe('createGeneralBackDispatcher', () => {
  it('returns false when no handler is registered', () => {
    const dispatcher = createGeneralBackDispatcher();

    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(dispatcher.getSize()).toBe(0);
  });

  it('calls handlers from the last registered to the first registered', () => {
    const dispatcher = createGeneralBackDispatcher();
    const calls: string[] = [];

    dispatcher.pushHandler(() => {
      calls.push('first');
      return false;
    });
    dispatcher.pushHandler(() => {
      calls.push('second');
      return false;
    });

    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(calls).toEqual(['second', 'first']);
  });

  it('stops at the first handler that handles the event', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);
    const second = vi.fn(() => false);
    const third = vi.fn(() => true);

    dispatcher.pushHandler(first);
    dispatcher.pushHandler(second);
    dispatcher.pushHandler(third);

    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(third).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();
    expect(first).not.toHaveBeenCalled();
  });

  it('treats a handler without a return value as handled', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);
    const second = vi.fn(() => {});

    dispatcher.pushHandler(first);
    dispatcher.pushHandler(second);

    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });

  it('continues to lower handlers when the top handler returns false', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);
    const second = vi.fn(() => false);

    dispatcher.pushHandler(first);
    dispatcher.pushHandler(second);

    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('unregisters handlers and ignores repeated unregister calls', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);
    const second = vi.fn(() => true);

    dispatcher.pushHandler(first);
    const unregisterSecond = dispatcher.pushHandler(second);
    expect(dispatcher.getSize()).toBe(2);

    unregisterSecond();
    unregisterSecond();
    expect(dispatcher.getSize()).toBe(1);
    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(second).not.toHaveBeenCalled();
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('keeps duplicate handler registrations independent', () => {
    const dispatcher = createGeneralBackDispatcher();
    const handler = vi.fn(() => false);

    const unregisterFirst = dispatcher.pushHandler(handler);
    dispatcher.pushHandler(handler);
    expect(dispatcher.getSize()).toBe(2);

    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(handler).toHaveBeenCalledTimes(2);

    unregisterFirst();
    expect(dispatcher.getSize()).toBe(1);
    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(handler).toHaveBeenCalledTimes(3);
  });

  it('continues with lower handlers after the top handler unregisters itself', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);

    dispatcher.pushHandler(first);
    const unregisterTop = dispatcher.pushHandler(() => {
      unregisterTop();
      return false;
    });

    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(first).toHaveBeenCalledTimes(1);
    expect(dispatcher.getSize()).toBe(1);
  });

  it('skips handlers that are unregistered during dispatch', () => {
    const dispatcher = createGeneralBackDispatcher();
    const first = vi.fn(() => true);
    const unregisterFirst = dispatcher.pushHandler(first);

    dispatcher.pushHandler(() => {
      unregisterFirst();
      return false;
    });

    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(first).not.toHaveBeenCalled();
    expect(dispatcher.getSize()).toBe(1);
  });

  it('does not call handlers registered during dispatch until the next event', () => {
    const dispatcher = createGeneralBackDispatcher();
    const late = vi.fn(() => true);
    let added = false;

    dispatcher.pushHandler(() => {
      if (!added) {
        added = true;
        dispatcher.pushHandler(late);
      }
      return false;
    });

    expect(dispatcher.fireBackEvent()).toBe(false);
    expect(late).not.toHaveBeenCalled();
    expect(dispatcher.getSize()).toBe(2);

    expect(dispatcher.fireBackEvent()).toBe(true);
    expect(late).toHaveBeenCalledTimes(1);
  });
});
