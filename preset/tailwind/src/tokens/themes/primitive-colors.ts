/**
 * Primitive colour theme layer: the single place a theme value is written.
 *
 * One ordered block list per theme: a block is a blank-line-separated group,
 * and each entry is [token, value]. Order, grouping, comments and values live
 * together, so a token cannot be listed without a value.
 */

import type { ColorLayerData } from './types.js';

export const primitiveColorData: ColorLayerData = {
  blocks: {
    light: [
      {
        entries: [
          ['--td-brand-1', '242 243 255'],
          ['--td-brand-2', '217 225 255'],
          ['--td-brand-3', '181 199 255'],
          ['--td-brand-4', '142 171 255'],
          ['--td-brand-5', '97 141 255'],
          ['--td-brand-6', '54 110 244'],
          ['--td-brand-7', '0 82 217'],
          ['--td-brand-8', '0 60 171'],
          ['--td-brand-9', '0 42 124'],
          ['--td-brand-10', '0 26 87'],
        ],
      },
      {
        entries: [
          ['--td-warning-1', '255 241 233'],
          ['--td-warning-2', '255 217 194'],
          ['--td-warning-3', '255 185 140'],
          ['--td-warning-4', '250 149 80'],
          ['--td-warning-5', '227 115 24'],
          ['--td-warning-6', '190 90 0'],
          ['--td-warning-7', '149 69 0'],
          ['--td-warning-8', '113 51 0'],
          ['--td-warning-9', '83 35 0'],
          ['--td-warning-10', '59 23 0'],
        ],
      },
      {
        entries: [
          ['--td-error-1', '255 240 237'],
          ['--td-error-2', '255 216 210'],
          ['--td-error-3', '255 185 176'],
          ['--td-error-4', '255 146 133'],
          ['--td-error-5', '246 104 93'],
          ['--td-error-6', '213 73 65'],
          ['--td-error-7', '173 53 47'],
          ['--td-error-8', '136 31 28'],
          ['--td-error-9', '104 7 10'],
          ['--td-error-10', '73 0 2'],
        ],
      },
      {
        entries: [
          ['--td-success-1', '227 249 233'],
          ['--td-success-2', '198 243 215'],
          ['--td-success-3', '146 218 178'],
          ['--td-success-4', '86 192 141'],
          ['--td-success-5', '43 164 113'],
          ['--td-success-6', '0 136 88'],
          ['--td-success-7', '0 108 69'],
          ['--td-success-8', '0 83 52'],
          ['--td-success-9', '0 59 35'],
          ['--td-success-10', '0 37 21'],
        ],
      },
      {
        entries: [
          ['--td-font-white-1', 'rgb(255, 255, 255)'],
          ['--td-font-white-2', 'rgba(255, 255, 255, 0.55)'],
          ['--td-font-white-3', 'rgba(255, 255, 255, 0.35)'],
          ['--td-font-white-4', 'rgba(255, 255, 255, 0.22)'],
        ],
      },
      {
        entries: [
          ['--td-font-gray-1', 'rgba(0, 0, 0, 0.9)'],
          ['--td-font-gray-2', 'rgba(0, 0, 0, 0.6)'],
          ['--td-font-gray-3', 'rgba(0, 0, 0, 0.4)'],
          ['--td-font-gray-4', 'rgba(0, 0, 0, 0.26)'],
        ],
      },
    ],
    dark: [
      {
        entries: [
          ['--td-brand-1', '27 47 81'],
          ['--td-brand-2', '23 52 99'],
          ['--td-brand-3', '20 57 117'],
          ['--td-brand-4', '16 61 136'],
          ['--td-brand-5', '13 66 154'],
          ['--td-brand-6', '5 75 190'],
          ['--td-brand-7', '38 103 212'],
          ['--td-brand-8', '69 130 230'],
          ['--td-brand-9', '105 158 245'],
          ['--td-brand-10', '150 187 248'],
        ],
      },
      {
        entries: [
          ['--td-warning-1', '79 42 29'],
          ['--td-warning-2', '88 47 33'],
          ['--td-warning-3', '115 60 35'],
          ['--td-warning-4', '167 93 43'],
          ['--td-warning-5', '207 110 45'],
          ['--td-warning-6', '220 118 51'],
          ['--td-warning-7', '232 147 92'],
          ['--td-warning-8', '236 191 145'],
          ['--td-warning-9', '238 215 191'],
          ['--td-warning-10', '243 233 220'],
        ],
      },
      {
        entries: [
          ['--td-error-1', '71 35 36'],
          ['--td-error-2', '94 42 45'],
          ['--td-error-3', '112 52 57'],
          ['--td-error-4', '131 56 62'],
          ['--td-error-5', '160 63 70'],
          ['--td-error-6', '198 71 81'],
          ['--td-error-7', '222 102 112'],
          ['--td-error-8', '236 136 142'],
          ['--td-error-9', '237 177 182'],
          ['--td-error-10', '238 206 208'],
        ],
      },
      {
        entries: [
          ['--td-success-1', '25 58 42'],
          ['--td-success-2', '26 66 48'],
          ['--td-success-3', '23 83 61'],
          ['--td-success-4', '13 122 85'],
          ['--td-success-5', '5 148 101'],
          ['--td-success-6', '67 175 138'],
          ['--td-success-7', '70 191 150'],
          ['--td-success-8', '128 210 182'],
          ['--td-success-9', '180 225 211'],
          ['--td-success-10', '222 237 232'],
        ],
      },
      {
        entries: [['--td-font-white-1', 'rgba(255, 255, 255, 0.9)']],
      },
    ],
  },
};

/** No primitive token keeps a single value across themes. */
export const themeInvariantColorTokens: readonly string[] = [];
