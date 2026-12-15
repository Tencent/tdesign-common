import type { ColorLayerData } from '../themes/types.js';
import type { TDesignPreflightOptions } from '../types.js';
import { renderColorBlock } from '../themes/render.js';
import { getDarkSelector } from './getDarkSelector.js';

/**
 * Render a colour layer (`:root` plus the dark selector block) for one
 * `ColorLayerData`. Primitive and semantic layers both go through this single
 * entry point and differ only in the data table they pass in.
 *
 * `String(darkSelector)` keeps `dark: false` emitting exactly what it used to,
 * so switching the layer to data changed no byte of the output.
 */
export function renderColorVars(data: ColorLayerData, options: Required<TDesignPreflightOptions>): string {
  const darkSelector = String(getDarkSelector(options));
  const light = renderColorBlock(':root', data.blocks.light);
  const dark = renderColorBlock(darkSelector, data.blocks.dark);

  return `
${light}

${dark}
  `;
}
