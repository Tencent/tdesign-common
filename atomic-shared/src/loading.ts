import type { AttachNode, LiteralUnion } from './types.js';

/** 所有子组件共用：内容展示 */
export interface TdLoadingContentProps<T = unknown> {
  /**
   * 加载文案。框架层可扩展为 string | ReactNode / VNode / Snippet。
   */
  text?: string | T;
  /**
   * 加载指示器。true 显示默认 Spinner，false 隐藏。
   * 框架层可扩展为 boolean | ReactNode / VNode / Snippet 以支持自定义内容。
   */
  indicator?: boolean | T;
  /**
   * 尺寸。支持 small / medium / large 或任意 CSS font-size 值（如 '24px'、'2em'）。
   * Spinner 使用 1em，设置此值即可等比缩放。
   * @default 'medium'
   */
  size?: LiteralUnion<'small' | 'medium' | 'large', string>;
  /** 是否继承父元素颜色（Spinner 和文字颜色跟随父元素） */
  inheritColor?: boolean;
}

/** 所有子组件共用：显示控制 */
export interface TdLoadingVisibilityProps {
  /** 是否处于加载状态 */
  loading?: boolean;
  /** 延迟显示时间（ms），防止短时加载闪烁 */
  delay?: number;
}

/** overlay / attach 共用：遮罩与层叠 */
export interface TdLoadingOverlayProps {
  /** 是否显示遮罩背景，遮罩层对包裹元素才有效 */
  showOverlay?: boolean;
  /** 自定义层级 */
  zIndex?: number;
}

/**
 * Teleport 子组件 props（fullscreen 和 attach 合并后共用）。
 * attach 默认 'body'，此时行为等同 fullscreen（fixed + useScrollLock）。
 */
export interface TdLoadingTeleportPropsBase<T = unknown>
  extends TdLoadingContentProps<T>, TdLoadingVisibilityProps, TdLoadingOverlayProps {
  /**
   * 挂载元素。字符串作为 CSS 选择器处理，函数返回目标 Element（返回 null 时 fallback 到 body），
   * 也可直接传已解析的 HTMLElement。
   * 默认 'body'，此时使用 fixed 定位并锁定滚动。
   * 示例：'body' 或 () => document.getElementById('app')
   * @default 'body'
   */
  attach?: AttachNode;
  /**
   * 是否阻止背景滚动穿透（全屏模式有效）
   * @default true
   */
  preventScrollThrough?: boolean;
}

/** 顶层组件完整 props */
export interface TdLoadingPropsBase<T = unknown> extends TdLoadingTeleportPropsBase<T> {
  /** 是否全屏（挂载到 body） */
  fullscreen?: boolean;
}
