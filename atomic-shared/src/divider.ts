export interface TdDividerPropsBase {
  /**
   * 文本位置（仅在水平分割线有效）
   *
   * @default center
   */
  align?: 'left' | 'right' | 'center';
  /**
   * 是否虚线（仅在水平分割线有效）
   *
   * @default false
   */
  dashed?: boolean;
  /**
   * 分隔线类型有两种：水平和垂直
   *
   * @default horizontal
   */
  layout?: 'vertical' | 'horizontal';
}
