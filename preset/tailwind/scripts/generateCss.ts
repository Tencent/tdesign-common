import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPreflights } from '../src/tokens/index.js';

const cssList = [
  {
    fileName: 'class-dark',
    dark: 'class',
  },
  {
    fileName: 'theme-dark',
    dark: {
      dark: '[theme-mode="dark"]',
    },
  },
] as const;

const dir = `${dirname(dirname(fileURLToPath(import.meta.url)))}/dist-css`;

await mkdir(dir, { recursive: true });

await Promise.all(
  cssList.map(({ dark, fileName }) => {
    const content = getPreflights({ dark })
      .map((preflight) => preflight.getCSS())
      .join('')
      .trim();

    return writeFile(`${dir}/${fileName}.css`, content, { encoding: 'utf8' });
  })
);
