import type { Preflight, TDesignPreflightOptions } from '../types.js';
import { primitiveColorData } from '../themes/primitive-colors.js';
import { semanticColorData } from '../themes/semantic-colors.js';
import { getFontVars } from './getFontVars.js';
import { getRadiusVars } from './getRadiusVars.js';
import { getShadowVars } from './getShadowVars.js';
import { renderColorVars } from './renderColorVars.js';

export function getPreflights(rawOptions: TDesignPreflightOptions = {}): Preflight[] {
  const options: Required<TDesignPreflightOptions> = {
    dark: 'class',
    ...rawOptions,
  };

  return [
    {
      layer: 'preflights',
      getCSS: () =>
        [
          getFontVars(),
          getRadiusVars(),
          getShadowVars(),
          renderColorVars(semanticColorData, options),
          renderColorVars(primitiveColorData, options),
        ].join(''),
    },
  ];
}
