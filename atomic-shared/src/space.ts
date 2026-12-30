import type { TdSizeEnum } from './types.js';
import { isNumber } from './es-toolkit.js';

export type TdSpaceResolvedSize = [number, number];

export interface TdSpacePropsBase<T = unknown> {
  /**
   * 间距方向
   *
   * @default horizontal
   */
  direction?: 'horizontal' | 'vertical';
  /**
   * 间距大小，可选预设值 small/medium/large，也可传数字（单位 px），
   * 或传 [rowGap, columnGap] 数组分别控制行列间距
   *
   * @default medium
   */
  size?: TdSizeEnum | number | TdSpaceResolvedSize;
  /**
   * 对齐方式
   */
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch';
  /**
   * 是否自动换行
   *
   * @default false
   */
  breakLine?: boolean;
  /**
   * 分隔符
   */
  separator?: string | T;
}

const presetSizeMap = {
  small: 8,
  medium: 16,
  large: 24,
} as const;

export function isTdSpaceCustomSize(size: TdSpacePropsBase['size']): size is number | TdSpaceResolvedSize {
  return isNumber(size) || Array.isArray(size);
}

export function resolveTdSpaceSize(size: TdSpacePropsBase['size'] = 'medium'): TdSpaceResolvedSize {
  if (Array.isArray(size)) return size;
  if (isNumber(size)) return [size, size];
  const presetSize = presetSizeMap[size] ?? presetSizeMap.medium;
  return [presetSize, presetSize];
}
