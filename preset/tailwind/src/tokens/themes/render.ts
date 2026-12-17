import type { ColorBlock } from './types.js';
import { flatMap } from 'es-toolkit';

/**
 * Render one theme block: the selector line, one blank-line-separated group per
 * `ColorBlock` (each comment above its token, then its declarations), then the
 * closing brace.
 *
 * Layout and values come from the same structure, so a listed token always has
 * a value; the only remaining way to break a block is listing a token twice,
 * which `checkThemeData` reports.
 *
 * @param selector - Selector or at-rule the block is written under.
 * @param blocks - Blocks in output order.
 * @returns The block, with no leading or trailing newline.
 */
export function renderColorBlock(selector: string, blocks: readonly ColorBlock[]): string {
  const groups = blocks.map((block) =>
    flatMap(block.entries, ([token, value]) => {
      const comment = block.comments?.[token];
      const declaration = `  ${token}: ${value};`;
      return comment ? [`  /* ${comment} */`, declaration] : [declaration];
    }).join('\n')
  );

  return `${selector} {\n${groups.join('\n\n')}\n}`;
}
