import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const CSS_DIR = dirname(fileURLToPath(import.meta.url));
const readCss = (name: string): string => readFileSync(resolve(CSS_DIR, name), 'utf8');

const LAYER_FILES = [
  'radius.css',
  'shadow.css',
  'layer-td.css',
  'animation.css',
  'breakpoints.css',
  'text-and-font.css',
  'semantic-colors.css',
  'primitive-colors.css',
];

describe('v4 CSS entry contract', () => {
  it('imports all layer stylesheets in order', () => {
    const imports = [...readCss('theme.css').matchAll(/@import '\.\/([\w-]+\.css)';/g)].map((match) => match[1]);
    expect(imports).toEqual(LAYER_FILES);
  });

  it('keeps the default dark variant on the .dark class', () => {
    expect(readCss('theme.css')).toContain('@custom-variant dark (&:where(.dark, .dark *));');
  });

  it('keeps @layer theme and @theme blocks in the colour layers', () => {
    for (const file of ['semantic-colors.css', 'primitive-colors.css']) {
      const css = readCss(file);
      expect(css).toContain('@layer theme {');
      expect(css).toContain('@theme {');
    }
  });

  it('keeps @theme blocks in the remaining layer stylesheets', () => {
    for (const file of ['radius.css', 'shadow.css', 'animation.css', 'breakpoints.css', 'text-and-font.css']) {
      expect(readCss(file)).toContain('@theme');
    }
  });

  it('keeps the layer-td variants', () => {
    const css = readCss('layer-td.css');
    const variants = [
      'layer-td',
      'layer-td1',
      'layer-td2',
      'layer-td3',
      'layer-td4',
      'layer-td5',
      'layer-td6',
      'layer-td7',
      'layer-td8',
      'layer-td9',
    ];
    for (const name of variants) {
      expect(css).toContain(`@custom-variant ${name} {`);
    }
  });
});
