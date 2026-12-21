import type { TdSizeEnum } from './types.js';
import { parseColorToRgb } from './cssUtils.js';

export interface TdTagPropsBase<T = unknown> {
  /**
   * 标签是否可关闭
   * @default false
   */
  closable?: boolean;
  /**
   * 自定义标签颜色，支持 CSS 颜色值
   * @default ''
   */
  color?: string;
  /**
   * 组件子元素
   */
  content?: string | T;
  /**
   * 组件子元素，同 content
   */
  default?: string | T;
  /**
   * 标签禁用态
   * @default false
   */
  disabled?: boolean;
  /**
   * 标签中的图标
   */
  icon?: T;
  /**
   * 标签最大宽度，宽度超出后会出现省略号。示例：'50px' / 80
   */
  maxWidth?: string | number;
  /**
   * 标签类型：方形、圆角方形、标记型
   * @default 'square'
   */
  shape?: 'square' | 'round' | 'mark';
  /**
   * 标签尺寸
   * @default 'medium'
   */
  size?: TdSizeEnum;
  /**
   * 组件风格
   * @default 'default'
   */
  theme?: 'default' | 'primary' | 'warning' | 'danger' | 'success';
  /**
   * 标签风格变体
   * @default 'dark'
   */
  variant?: 'dark' | 'light' | 'outline' | 'light-outline';
  /**
   * 标签标题,hover 时展示,默认为标签内容
   * @default ''
   */
  title?: string;
  /**
   * 点击时触发
   */
  onClick?: (context: { e: MouseEvent }) => void;
  /**
   * 点击关闭按钮时触发
   */
  onClose?: (context: { e: MouseEvent }) => void;
}

export interface TdTagCheckPropsBase<T = unknown> {
  /**
   * 是否选中（受控）
   */
  checked?: boolean;
  /**
   * 透传标签选中态属性
   */
  checkedProps?: TdTagPropsBase<T>;
  /**
   * 透传标签选中态属性
   */
  uncheckedProps?: TdTagPropsBase<T>;
  /**
   * 默认是否选中（非受控）
   * @default false
   */
  defaultChecked?: boolean;
  /**
   * 组件子元素,可传入数组: [选中内容, 非选中内容]
   */
  content?: string | number | string[] | T;
  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;
  /**
   * 尺寸
   * @default 'medium'
   */
  size?: TdSizeEnum;
  /**
   * 点击时触发
   */
  onClick?: (context: { e: MouseEvent }) => void;
}

export interface TdTagCheckGroupOption<T = unknown> {
  label: string | T;
  value: string | number;
  avatar?: string;
  size?: TdSizeEnum;
  disabled?: boolean;
}

export interface TdTagCheckGroupPropsBase<T = unknown> extends Pick<
  TdTagCheckPropsBase<T>,
  'checkedProps' | 'uncheckedProps'
> {
  /**
   * 是否支持多选，false 时最多选中一个
   * @default false
   */
  multiple?: boolean;
  /**
   * 标签选项列表
   */
  options?: TdTagCheckGroupOption<T>[];
}

export type TdTagCheckGroupValue = Array<string | number>;

export interface TdTagCheckChangeContext {
  e: MouseEvent | KeyboardEvent;
  value: string | number;
}

export interface TdTagCheckGroupChangeContext extends TdTagCheckChangeContext {
  type: 'check' | 'uncheck';
}

/**
 * Get the complete inline style for a custom-colored tag,
 * including CSS variable definitions and variant-aware property mappings.
 *
 * Variant behavior:
 * - **dark**: `background-color = color`, `color = contrast` (white/black)
 * - **light**: `background-color = color-light (10% opacity)`, `color = color`
 * - **outline**: `border-color = color`, `color = color`, no background override
 * - **light-outline**: `background-color = color-light`, `border-color = color`, `color = color`
 *
 * @param color CSS color string
 * @param variant Tag variant, defaults to 'dark'
 * @returns Style object with CSS variables + mapped properties, or undefined
 *
 * @example
 * getTagColorStyle('#0052d9', 'light')
 * // => {
 * //   '--td-tag-color': '#0052d9',
 * //   '--td-tag-color-light': 'rgba(0, 82, 217, 0.1)',
 * //   '--td-tag-color-contrast': 'white',
 * //   backgroundColor: 'var(--td-tag-color-light)',
 * //   color: 'var(--td-tag-color)',
 * // }
 */
export function getTagColorStyle(
  color: string | undefined,
  variant: TdTagPropsBase['variant'] = 'dark'
): Record<string, string> | undefined {
  if (!color) return undefined;
  const vars = getTagColorVars(color);
  if (!vars) return undefined;

  return {
    ...vars,
    ...(variant !== 'outline' && {
      backgroundColor: variant === 'dark' ? 'var(--td-tag-color)' : 'var(--td-tag-color-light)',
    }),
    ...((variant === 'outline' || variant === 'light-outline') && {
      borderColor: 'var(--td-tag-color)',
    }),
    color: variant === 'dark' ? 'var(--td-tag-color-contrast)' : 'var(--td-tag-color)',
  };
}

/**
 * Parse a custom tag color and return CSS variables for variant-aware styling.
 *
 * Returns three CSS custom properties:
 * - `--td-tag-color`: the original color value
 * - `--td-tag-color-light`: a 10% opacity tint of the color (for light/light-outline variants)
 * - `--td-tag-color-contrast`: `white` or `black` based on luminance (for dark variant text)
 *
 * The component / variant system is responsible for mapping these variables
 * to `background-color`, `border-color`, and `color` based on the active variant.
 *
 * @param color CSS color string (hex, rgb, rgba, or named color)
 * @returns CSS variables object, or undefined if color is empty
 *
 * @example
 * getTagColorVars('#0052d9')
 * // => {
 * //   '--td-tag-color': '#0052d9',
 * //   '--td-tag-color-light': 'rgba(0, 82, 217, 0.1)',
 * //   '--td-tag-color-contrast': 'white',
 * // }
 */
const toLinearChannel = (channel: number): number => {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

export function getTagColorVars(color: string): Record<string, string> | undefined {
  if (!color) return undefined;

  const rgb = parseColorToRgb(color);
  const luminance = rgb
    ? 0.2126 * toLinearChannel(rgb.r) + 0.7152 * toLinearChannel(rgb.g) + 0.0722 * toLinearChannel(rgb.b)
    : 0;
  const lightShade = rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)` : 'rgba(0, 0, 0, 0.1)';

  return {
    '--td-tag-color': color,
    '--td-tag-color-light': lightShade,
    '--td-tag-color-contrast': luminance > 0.5 ? 'black' : 'white',
  };
}
