/**
 * Semantic colour theme layer: the single place a theme value is written.
 *
 * One ordered block list per theme: a block is a blank-line-separated group,
 * and each entry is [token, value]. Order, grouping, comments and values live
 * together, so a token cannot be listed without a value.
 */

import type { ColorLayerData } from './types.js';

export const semanticColorData: ColorLayerData = {
  blocks: {
    light: [
      {
        entries: [
          ['--td-brand', 'var(--td-brand-7)'],
          ['--td-brand-hover', 'var(--td-brand-6)'],
          ['--td-brand-focus', 'var(--td-brand-2)'],
          ['--td-brand-active', 'var(--td-brand-8)'],
          ['--td-brand-disabled', 'var(--td-brand-3)'],
          ['--td-brand-light', 'var(--td-brand-1)'],
          ['--td-brand-light-hover', 'var(--td-brand-2)'],
        ],
      },
      {
        entries: [
          ['--td-warning', 'var(--td-warning-5)'],
          ['--td-warning-hover', 'var(--td-warning-4)'],
          ['--td-warning-focus', 'var(--td-warning-2)'],
          ['--td-warning-active', 'var(--td-warning-6)'],
          ['--td-warning-disabled', 'var(--td-warning-3)'],
          ['--td-warning-light', 'var(--td-warning-1)'],
          ['--td-warning-light-hover', 'var(--td-warning-2)'],
        ],
      },
      {
        entries: [
          ['--td-error', 'var(--td-error-6)'],
          ['--td-error-hover', 'var(--td-error-5)'],
          ['--td-error-focus', 'var(--td-error-2)'],
          ['--td-error-active', 'var(--td-error-7)'],
          ['--td-error-disabled', 'var(--td-error-3)'],
          ['--td-error-light', 'var(--td-error-1)'],
          ['--td-error-light-hover', 'var(--td-error-2)'],
        ],
      },
      {
        entries: [
          ['--td-success', 'var(--td-success-5)'],
          ['--td-success-hover', 'var(--td-success-4)'],
          ['--td-success-focus', 'var(--td-success-2)'],
          ['--td-success-active', 'var(--td-success-6)'],
          ['--td-success-disabled', 'var(--td-success-3)'],
          ['--td-success-light', 'var(--td-success-1)'],
          ['--td-success-light-hover', 'var(--td-success-2)'],
        ],
      },
      {
        entries: [
          ['--td-text-primary', 'var(--td-font-gray-1)'],
          ['--td-text-secondary', 'var(--td-font-gray-2)'],
          ['--td-text-placeholder', 'var(--td-font-gray-3)'],
          ['--td-text-disabled', 'var(--td-font-gray-4)'],
          ['--td-text-brand', 'var(--td-brand-7)'],
          ['--td-text-link', 'var(--td-brand-8)'],
          ['--td-ring', 'var(--td-font-gray-2)'],
        ],
      },
      {
        comments: {
          '--td-chart-1': `Chart categorical series colours (shadcn chart token defaults), complete
     colour values — not channel triplets. Consumed as var(--td-chart-N) by the
     chart token in colors.ts, and re-exposed below as the engine-agnostic bare
     aliases --chart-1..5 consumed by the ChartConfig default assignment
     (resolveChartColors, cycled by index).`,
        },
        entries: [
          ['--td-chart-1', 'oklch(0.646 0.222 41.116)'],
          ['--td-chart-2', 'oklch(0.6 0.118 184.704)'],
          ['--td-chart-3', 'oklch(0.398 0.07 227.392)'],
          ['--td-chart-4', 'oklch(0.828 0.189 84.429)'],
          ['--td-chart-5', 'oklch(0.769 0.188 70.08)'],
          ['--chart-1', 'var(--td-chart-1)'],
          ['--chart-2', 'var(--td-chart-2)'],
          ['--chart-3', 'var(--td-chart-3)'],
          ['--chart-4', 'var(--td-chart-4)'],
          ['--chart-5', 'var(--td-chart-5)'],
        ],
      },
      {
        comments: {
          '--td-gray-color-10': `Same category as --td-mark-color: theme-invariant literal colors (identical
     in light/dark). Gray palette values in tokens are all literals without CSS
     variables, so per legacy (_light.less/_dark.less's
     --td-gray-color-10: #4b4b4b) we expose gray-10 separately for var()
     references (ghost ripple, etc.)`,
        },
        entries: [
          ['--td-mark-color', '#fcdf47'],
          ['--td-gray-color-10', '#4b4b4b'],
        ],
      },
      {
        entries: [
          ['--td-page', '238 238 238'],
          ['--td-container', '255 255 255'],
          ['--td-container-hover', '243 243 243'],
          ['--td-container-active', '232 232 232'],
          ['--td-container-select', '255 255 255'],
          ['--td-container-secondary', '243 243 243'],
          ['--td-container-secondary-hover', '238 238 238'],
          ['--td-container-secondary-active', '221 221 221'],
        ],
      },
      {
        entries: [
          ['--td-color-component', '232 232 232'],
          ['--td-color-component-hover', '221 221 221'],
          ['--td-color-component-active', '166 166 166'],
          ['--td-color-component-border', '221 221 221'],
          ['--td-color-component-stroke', '232 232 232'],
          ['--td-color-component-disabled', '238 238 238'],
          ['--td-color-component-special', 'rgb(255 255 255)'],
          ['--td-color-component-secondary', '221 221 221'],
          ['--td-color-component-secondary-hover', '198 198 198'],
          ['--td-color-component-secondary-active', '166 166 166'],
        ],
      },
      {
        entries: [
          ['--td-ripple-color-gray', 'var(--td-gray-color-10)'],
          ['--td-ripple-color-component', 'rgb(var(--td-color-component-active))'],
          ['--td-ripple-color-container', 'rgb(var(--td-container-active))'],
          ['--td-ripple-color-brand', 'rgb(var(--td-brand-active))'],
          ['--td-ripple-color-success', 'rgb(var(--td-success-active))'],
          ['--td-ripple-color-warning', 'rgb(var(--td-warning-active))'],
          ['--td-ripple-color-error', 'rgb(var(--td-error-active))'],
        ],
      },
      {
        comments: {
          '--td-scrollbar-color': `Native thin-scrollbar thumb colors (legacy _light.less):
     --td-scrollbar-color: rgba(0, 0, 0, .1); hover: rgba(0, 0, 0, .3)`,
        },
        entries: [
          ['--td-scrollbar-color', 'rgb(0 0 0 / 0.1)'],
          ['--td-scrollbar-hover-color', 'rgb(0 0 0 / 0.3)'],
        ],
      },
    ],
    dark: [
      {
        entries: [
          ['--td-brand', 'var(--td-brand-8)'],
          ['--td-brand-hover', 'var(--td-brand-7)'],
          ['--td-brand-focus', 'var(--td-brand-2)'],
          ['--td-brand-active', 'var(--td-brand-9)'],
          ['--td-brand-disabled', 'var(--td-brand-3)'],
          ['--td-brand-light', 'var(--td-brand-1)'],
          ['--td-brand-light-hover', 'var(--td-brand-2)'],
        ],
      },
      {
        entries: [
          ['--td-warning', 'var(--td-warning-5)'],
          ['--td-warning-hover', 'var(--td-warning-4)'],
          ['--td-warning-focus', 'var(--td-warning-2)'],
          ['--td-warning-active', 'var(--td-warning-6)'],
          ['--td-warning-disabled', 'var(--td-warning-3)'],
          ['--td-warning-light', 'var(--td-warning-1)'],
          ['--td-warning-light-hover', 'var(--td-warning-2)'],
        ],
      },
      {
        entries: [
          ['--td-error', 'var(--td-error-6)'],
          ['--td-error-hover', 'var(--td-error-5)'],
          ['--td-error-focus', 'var(--td-error-2)'],
          ['--td-error-active', 'var(--td-error-7)'],
          ['--td-error-disabled', 'var(--td-error-3)'],
          ['--td-error-light', 'var(--td-error-1)'],
          ['--td-error-light-hover', 'var(--td-error-2)'],
        ],
      },
      {
        entries: [
          ['--td-success', 'var(--td-success-5)'],
          ['--td-success-hover', 'var(--td-success-4)'],
          ['--td-success-focus', 'var(--td-success-2)'],
          ['--td-success-active', 'var(--td-success-6)'],
          ['--td-success-disabled', 'var(--td-success-3)'],
          ['--td-success-light', 'var(--td-success-1)'],
          ['--td-success-light-hover', 'var(--td-success-2)'],
        ],
      },
      {
        entries: [
          ['--td-text-primary', 'var(--td-font-white-1)'],
          ['--td-text-secondary', 'var(--td-font-white-2)'],
          ['--td-text-placeholder', 'var(--td-font-white-3)'],
          ['--td-text-disabled', 'var(--td-font-white-4)'],
          ['--td-text-brand', 'var(--td-brand-8)'],
          ['--td-text-link', 'var(--td-brand-8)'],
          ['--td-ring', 'var(--td-font-white-2)'],
        ],
      },
      {
        entries: [
          ['--td-chart-1', 'oklch(0.488 0.243 264.376)'],
          ['--td-chart-2', 'oklch(0.696 0.17 162.48)'],
          ['--td-chart-3', 'oklch(0.769 0.188 70.08)'],
          ['--td-chart-4', 'oklch(0.627 0.194 149.214)'],
          ['--td-chart-5', 'oklch(0.645 0.246 16.439)'],
          ['--chart-1', 'var(--td-chart-1)'],
          ['--chart-2', 'var(--td-chart-2)'],
          ['--chart-3', 'var(--td-chart-3)'],
          ['--chart-4', 'var(--td-chart-4)'],
          ['--chart-5', 'var(--td-chart-5)'],
        ],
      },
      {
        entries: [
          ['--td-page', '24 24 24'],
          ['--td-container', '36 36 36'],
          ['--td-container-hover', '44 44 44'],
          ['--td-container-active', '75 75 75'],
          ['--td-container-select', '94 94 94'],
          ['--td-container-secondary', '44 44 44'],
          ['--td-container-secondary-hover', '57 57 57'],
          ['--td-container-secondary-active', '94 94 94'],
        ],
      },
      {
        entries: [
          ['--td-color-component', '57 57 57'],
          ['--td-color-component-hover', '75 75 75'],
          ['--td-color-component-active', '94 94 94'],
          ['--td-color-component-border', '94 94 94'],
          ['--td-color-component-stroke', '57 57 57'],
          ['--td-color-component-disabled', '44 44 44'],
          ['--td-color-component-special', 'transparent'],
          ['--td-color-component-secondary', '75 75 75'],
          ['--td-color-component-secondary-hover', '94 94 94'],
          ['--td-color-component-secondary-active', '119 119 119'],
        ],
      },
      {
        comments: {
          '--td-ripple-color-gray': `Deliberately re-declared with the same values as :root: var() substitution
     of a custom property happens on the element where it is declared, so nested
     dark mode (.dark wrapping a local region) must re-evaluate in this block,
     otherwise it inherits the already-substituted light values from :root`,
        },
        entries: [
          ['--td-ripple-color-gray', 'var(--td-gray-color-10)'],
          ['--td-ripple-color-component', 'rgb(var(--td-color-component-active))'],
          ['--td-ripple-color-container', 'rgb(var(--td-container-active))'],
          ['--td-ripple-color-brand', 'rgb(var(--td-brand-active))'],
          ['--td-ripple-color-success', 'rgb(var(--td-success-active))'],
          ['--td-ripple-color-warning', 'rgb(var(--td-warning-active))'],
          ['--td-ripple-color-error', 'rgb(var(--td-error-active))'],
        ],
      },
      {
        comments: {
          '--td-scrollbar-color': `Native thin-scrollbar thumb colors (legacy _dark.less):
     --td-scrollbar-color: rgba(255, 255, 255, .1); hover: rgba(255, 255, 255, .3).
     Re-declared (not inherited) for the same nested-dark-mode reason as the
     ripple colors above`,
        },
        entries: [
          ['--td-scrollbar-color', 'rgb(255 255 255 / 0.1)'],
          ['--td-scrollbar-hover-color', 'rgb(255 255 255 / 0.3)'],
        ],
      },
    ],
  },
};

/**
 * Tokens with exactly one value for every theme: declared in the light blocks
 * only, never re-declared in dark. `--td-mark-color` is a literal yellow;
 * `--td-gray-color-10` is a legacy gray literal the palette never varies.
 */
export const themeInvariantColorTokens: readonly string[] = ['--td-mark-color', '--td-gray-color-10'];
