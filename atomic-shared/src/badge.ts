export interface TdBadgePropsBase<T = unknown> {
  /**
   * 徽标显示的数字或内容，可以是字符串、数字
   * @default 0
   */
  count?: string | number | T;
  /**
   * 是否显示为圆点徽标
   * @default false
   */
  dot?: boolean;
  /**
   * 数字超过 maxCount 后，显示 `${maxCount}+`
   * @default 99
   */
  maxCount?: number;
  /**
   * 徽标相对于右上角的偏移量，[x, y]，支持像素值或其他单位
   */
  offset?: [string | number, string | number];
  /**
   * 徽标形状
   * @default 'circle'
   */
  shape?: 'circle' | 'round';
  /**
   * 当 count 为 0 时，不显示徽标。设置为 true 则显示
   * @default false
   */
  showZero?: boolean;
  /**
   * 徽标尺寸
   * @default 'medium'
   */
  size?: 'small' | 'medium';
}
