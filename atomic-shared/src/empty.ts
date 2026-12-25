import type { TdSizeEnum } from './types.js';

export interface TdEmptyPropsBase<T = unknown> {
  /**
   * 操作按钮
   */
  action?: T;
  /**
   * 描述文字
   */
  description?: string | T;
  /**
   * 组件图片，值类型为字符串时表示图片地址，值类型为 TNode 时自定义内容。
   *
   * 传 `null` / `false` 表示**不渲染图标区**（仅保留文字，用于表格空态等紧凑场景）。
   * 该语义三端（vue / react / svelte）保持一致。
   */
  image?: string | T | null | false;
  /**
   * 透传图片样式
   */
  imageStyle?: Record<string, string>;
  /**
   * 空状态的尺寸
   * @default 'medium'
   */
  size?: TdSizeEnum;
  /**
   * 错误标题
   */
  title?: string | T;
  /**
   * 组件类型，对应内置图片和标题
   * @default 'empty'
   */
  type?: 'empty' | 'success' | 'fail' | 'network-error' | 'maintenance';
}
