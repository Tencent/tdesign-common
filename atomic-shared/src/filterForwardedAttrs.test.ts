import { describe, expect, it } from 'vitest';
import { filterForwardedAttrs } from './filterForwardedAttrs';

const noop = (): void => undefined;

describe('filterForwardedAttrs', () => {
  it('forwards all attrs unchanged when no options are given', () => {
    const attrs: Record<string, unknown> = {
      id: 'btn',
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      onClickCapture: noop,
      disabled: false,
      title: undefined,
      value: null,
    };

    expect(filterForwardedAttrs(attrs)).toEqual(attrs);
  });

  it('omits only class when omitClass is true', () => {
    const attrs = {
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      id: 'btn',
      tabIndex: 0,
    };

    expect(filterForwardedAttrs(attrs, { omitClass: true })).toEqual({
      className: 'react-class',
      onClick: noop,
      id: 'btn',
      tabIndex: 0,
    });
  });

  it('omits only className when omitClassName is true', () => {
    const attrs = {
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      id: 'btn',
      tabIndex: 0,
    };

    expect(filterForwardedAttrs(attrs, { omitClassName: true })).toEqual({
      class: 'vue-class',
      onClick: noop,
      id: 'btn',
      tabIndex: 0,
    });
  });

  it('drops all onClick* handlers when disabled is true while keeping other attrs', () => {
    const attrs = {
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      onClickCapture: noop,
      onClickOutside: noop,
      onMouseEnter: noop,
      onKeyDown: noop,
      id: 'btn',
    };

    expect(filterForwardedAttrs(attrs, { disabled: true })).toEqual({
      class: 'vue-class',
      className: 'react-class',
      onMouseEnter: noop,
      onKeyDown: noop,
      id: 'btn',
    });
  });

  it('applies disabled and both omit options together', () => {
    const attrs = {
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      onClickCapture: noop,
      onMouseEnter: noop,
      id: 'btn',
      ariaLabel: 'button',
    };

    expect(filterForwardedAttrs(attrs, { disabled: true, omitClass: true, omitClassName: true })).toEqual({
      onMouseEnter: noop,
      id: 'btn',
      ariaLabel: 'button',
    });
  });

  it('preserves the generic return type as Partial<T>', () => {
    interface ButtonAttrs {
      class: string;
      disabled: boolean;
      onClick: () => void;
    }
    const attrs: ButtonAttrs = {
      class: 'td-button',
      disabled: false,
      onClick: noop,
    };

    const filtered = filterForwardedAttrs(attrs, { omitClass: true });
    const typed: Partial<ButtonAttrs> = filtered;
    expect(typed.disabled).toBe(false);
    expect(typed.disabled satisfies boolean | undefined).toBe(false);
    expect(typed.onClick).toBe(attrs.onClick);
  });

  it('returns an empty object for empty input and does not mutate attrs', () => {
    expect(filterForwardedAttrs({})).toEqual({});

    const attrs = {
      class: 'vue-class',
      className: 'react-class',
      onClick: noop,
      id: 'btn',
      disabled: false,
    };
    const snapshot = { ...attrs };
    const result = filterForwardedAttrs(attrs, { disabled: true, omitClass: true, omitClassName: true });

    expect(result).toEqual({ id: 'btn', disabled: false });
    expect(attrs).toEqual(snapshot);
    expect(attrs).not.toBe(result);
  });
});
