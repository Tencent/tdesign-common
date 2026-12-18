# @tdesign/atomic-shared

Framework-agnostic shared primitives for TDesign components. It contains no framework runtime dependency, so Vue, React, and other TDesign component libraries can share the same button prop types and ripple animation.

## Install

```bash
npm i @tdesign/atomic-shared
# or
pnpm i @tdesign/atomic-shared
```

## Exports

### Button prop types

```ts
import type { TdButtonPropsBase, TdSizeEnum } from '@tdesign/atomic-shared';
```

- `TdSizeEnum`: `'small' | 'medium' | 'large'`
- `TdButtonPropsBase<T, TIcon = T>`: base button props shared across frameworks (icon, size, theme, variant, ghost, shape, block, loading, tag, href, and more).

### Ripple

```ts
import { createRipple, getRippleColor } from '@tdesign/atomic-shared';
import type { RippleOptions } from '@tdesign/atomic-shared';

const cleanup = createRipple(buttonEl, { fixedRippleColor: 'rgba(0, 0, 0, 0.35)' });

// Remove listeners, observers, and leftover nodes when the host is unmounted
cleanup();
```

- `RippleOptions`: options for `createRipple` (`fixedRippleColor?: string`).
- `getRippleColor(el, fixedRippleColor?)`: resolves the ripple color in priority order: `fixedRippleColor` → CSS variable `--td-ripple-color` → `rgba(0, 0, 0, 0.35)`.
- `createRipple(el, opts?)`: attaches the skewed-sweep click feedback animation to a host element and returns a cleanup function. It respects `prefers-reduced-motion: reduce` and skips disabled hosts (`:disabled`, `[aria-disabled="true"]`, `[data-disabled]`).

Override the ripple color per theme with the `--td-ripple-color` CSS variable on the host element:

```css
.ripple-host {
  --td-ripple-color: rgba(0, 0, 0, 0.35);
}
```

## Development

Install workspace dependencies from the repository root with `pnpm install`, then run inside `atomic-shared`:

```bash
npm run build
npm test
npm run lint:tsc
```

- `build` compiles `src` to `dist`; `npm pack` / `npm publish` run it automatically through `prepack`.
- `test` runs the ripple unit tests.
