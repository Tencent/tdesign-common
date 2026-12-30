import type { TdPopupPlacement } from './popup.js';

export type TdTooltipTriggerType = 'hover' | 'click' | 'focus' | 'context-menu';

export type TdTooltipTheme = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'light';

export interface TdTooltipPropsBase<T> {
  /**
   * 浮层里面的内容
   */
  content?: string | T;
  /**
   * 延迟出现提示，单位：毫秒
   */
  delay?: number;
  /**
   * 是否在关闭浮层时销毁浮层
   * @default true
   */
  destroyOnClose?: boolean;
  /**
   * 浮层出现位置
   * @default 'top'
   */
  placement?: TdPopupPlacement;
  /**
   * 用于设置提示默认显示多长时间之后消失，初始第一次有效，单位：毫秒
   */
  duration?: number;
  /**
   * 触发方式
   * @default 'hover'
   */
  trigger?: TdTooltipTriggerType;
  /**
   * 主题
   * @default 'default'
   */
  theme?: TdTooltipTheme;
  /**
   * 是否显示箭头
   * @default true
   */
  showArrow?: boolean;
  /**
   * 箭头宽度（像素）
   * @default 10
   */
  arrowWidth?: number;
  /**
   * 箭头高度（像素）
   * @default 5
   */
  arrowHeight?: number;
  /**
   * 是否默认显示
   * @default false
   */
  defaultOpen?: boolean;
}
