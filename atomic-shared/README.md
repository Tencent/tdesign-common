# @tdesign/atomic-shared

Framework-agnostic shared primitives for TDesign components. It contains no framework runtime dependency, so Vue, React, and other TDesign component libraries can share the same button prop types and ripple animation.

## Install

```bash
npm i @tdesign/atomic-shared
# or
pnpm i @tdesign/atomic-shared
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
