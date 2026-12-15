import { describe, expect, it } from 'vitest';
import { getRadiusVars } from './getRadiusVars';

describe('getRadiusVars', () => {
  it('should generate radius vars', () => {
    expect(getRadiusVars()).toMatchInlineSnapshot(`
      "
      :root{
        --td-radius: .375rem; /* 6px */
        --td-radius-delta: .125rem; /* 2px */
        --td-radius-default: calc(var(--td-radius) - var(--td-radius-delta) - 1px); /* 3px */
      }"
    `);
  });
});
