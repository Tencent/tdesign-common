import type { TdSizeEnum } from './types';

export interface TdButtonPropsBase<T, TIcon = T> {
  /**
   * 按钮内部图标，可完全自定义
   */
  icon?: TIcon;
  /**
   * 右侧内容，可用于定义右侧图标
   */
  suffix?: TIcon;
  /**
   * 是否显示为禁用状态
   *
   * @default false
   */
  disabled?: boolean;
  /**
   * 组件尺寸
   *
   * @default 'medium'
   */
  size?: TdSizeEnum;
  /**
   * 组件风格，依次为默认色、品牌色、危险色、警告色、成功色；未传时 variant 为 base 默认 primary，其余默认 default
   */
  theme?: 'default' | 'primary' | 'danger' | 'warning' | 'success';
  /**
   * 按钮形式，基础、线框、虚线、文字
   *
   * @default 'base'
   */
  variant?: 'base' | 'text' | 'outline' | 'dashed';
  /**
   * 是否为幽灵按钮（镂空按钮），可与任意 variant 叠加
   *
   * @default false
   */
  ghost?: boolean;
  /**
   * 按钮形状
   *
   * @default 'rectangle'
   */
  shape?: 'rectangle' | 'square' | 'round' | 'circle';
  /**
   * 是否为块级元素，宽度充满父容器
   *
   * @default false
   */
  block?: boolean;
  /**
   * 按钮原生 type 属性
   *
   * @default 'button'
   */
  type?: 'submit' | 'reset' | 'button';
  /**
   * 是否显示为加载状态
   *
   * @default false
   */
  loading?: boolean;
  /**
   * 渲染按钮的 HTML 标签；优先级低于 as / asChild，高于 href 推断
   */
  tag?: 'button' | 'a' | 'div';
  /**
   * 跳转地址；无显式 tag / as / asChild 且 href 非空时渲染 <a>
   */
  href?: string;
  /**
   * 按钮内容；默认 slot / children 优先，content 作为兜底
   */
  content?: T;
  /**
   * 原生 form 属性，用于按 id 触发关联表单事件
   */
  form?: string;
}
