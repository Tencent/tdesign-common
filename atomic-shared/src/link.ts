import type { TdSizeEnum } from './types.js';

export interface TdLinkPropsBase<T, TIcon = T> {
  /**
   * 链接内容
   */
  content?: T;
  /**
   * 禁用链接
   *
   * @default false
   */
  disabled?: boolean;
  /**
   * 使得浏览器将链接的 URL 视为可下载资源
   */
  download?: string | boolean;
  /**
   * 链接悬浮态样式，可选：文本变色 或 添加下划线
   *
   * @default 'underline'
   */
  hover?: 'color' | 'underline';
  /**
   * 跳转链接
   *
   * @default ''
   */
  href?: string;
  /**
   * 前置图标
   */
  prefixIcon?: TIcon;
  /**
   * 组件尺寸
   *
   * @default 'medium'
   */
  size?: TdSizeEnum;
  /**
   * 后置图标
   */
  suffixIcon?: TIcon;
  /**
   * 链接关系，与 HTML 的 rel 属性一致
   */
  rel?: string;
  /**
   * 跳转方式，与 HTML 的 target 属性一致
   *
   * @default ''
   */
  target?: '_blank' | '_self' | '_parent' | '_top' | string;
  /**
   * 组件风格，依次为默认色、品牌色、危险色、警告色、成功色
   *
   * @default 'default'
   */
  theme?: 'default' | 'primary' | 'danger' | 'warning' | 'success';
  /**
   * 普通状态是否显示链接下划线
   *
   * @default false
   */
  underline?: boolean;
}
