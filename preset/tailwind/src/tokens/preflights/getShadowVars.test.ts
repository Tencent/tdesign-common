import { describe, expect, it } from 'vitest';
import { getShadowVars } from './getShadowVars';

describe('getShadowVars', () => {
  it('should generate shadow vars', () => {
    expect(getShadowVars()).toMatchInlineSnapshot(`
      "
      :root {
        --td-shadow-1: 0 1px 10px rgba(0 0 0 / 0.05), 0 4px 5px rgba(0 0 0 / 0.08), 0 2px 4px -1px rgba(0 0 0 / 0.12);
        --td-shadow-2: 0 3px 14px 2px rgba(0 0 0 / 0.05), 0 8px 10px 1px rgba(0 0 0 / 0.06), 0 5px 5px -3px rgba(0 0 0 / 0.10);
        --td-shadow-3: 0 6px 30px 5px rgba(0 0 0 / 0.05), 0 16px 24px 2px rgba(0 0 0 / 0.04), 0 8px 10px -5px rgba(0 0 0 / 0.08);
        --td-shadow-4: 0 2px 8px 0 rgba(0 0 0 / 0.06);
      }
        "
    `);
  });
});
