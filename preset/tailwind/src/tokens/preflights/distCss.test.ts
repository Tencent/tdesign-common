import { describe, expect, it } from 'vitest';
import type { TDesignPreflightOptions } from '../types';
import { getPreflights } from '../index';

const renderDistCss = (options: TDesignPreflightOptions): string =>
  getPreflights(options)
    .map((preflight) => (preflight as any).getCSS())
    .join('')
    .trim();

describe('dist-css output', () => {
  it('generates class-dark.css bytes', () => {
    expect(renderDistCss({ dark: 'class' })).toMatchSnapshot();
  });

  it('generates theme-dark.css bytes', () => {
    expect(renderDistCss({ dark: { dark: '[theme-mode="dark"]' } })).toMatchSnapshot();
  });
});
