export interface TdCollapseRootPropsBase<T> {
  /**
   * 是否为无边框模式
   * @default false
   */
  borderless?: boolean;
  /**
   * 默认是否展开全部
   * @default false
   */
  defaultExpandAll?: boolean;
  /**
   * 是否禁用全部面板
   * @default false
   */
  disabled?: boolean;
  /**
   * 展开图标。值为 undefined 或 false 则不显示展开图标；值为 true 显示默认图标；值类型为函数，则表示完全自定义展开图标
   * @default true
   */
  expandIcon?: boolean | T;
  /**
   * 展开图标的位置，左侧或右侧
   * @default 'left'
   */
  expandIconPlacement?: 'left' | 'right';
  /**
   * 是否允许点击整行标题展开面板
   * @default true
   */
  expandOnRowClick?: boolean;
  /**
   * 当前面板处理折叠状态时，是否销毁面板内容
   * @default false
   */
  destroyOnCollapse?: boolean;
}

/**
 * Framework-agnostic discriminated union for CollapseRoot.
 * `value` / `defaultValue` / `onValueChange` are narrowed by `type`.
 * `expandMutex` is deliberately excluded — it is a legacy facade-only prop
 * translated into `type` (+ `collapsible`) by the facade / `useCollapseRoot`.
 */
export type TdCollapseRootProps<T> =
  | (TdCollapseRootPropsBase<T> & {
      type?: 'single';
      collapsible?: boolean;
      value?: string;
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    })
  | (TdCollapseRootPropsBase<T> & {
      type?: 'multiple';
      value?: string[];
      defaultValue?: string[];
      onValueChange?: (value: string[]) => void;
    });

export interface TdCollapseItemPropsBase {
  /**
   * 当前面板处理折叠状态时，是否销毁面板内容
   * @default undefined
   */
  destroyOnCollapse?: boolean;
}

/**
 * Facade-only props for CollapsePanel (L2) that are NOT inherited from TdCollapseItemProps.
 * `value` / `disabled` / `destroyOnCollapse` come from TdCollapseItemProps.
 * Generic T is the framework-specific content render type (ReactNode / VNode / Snippet).
 */
export interface TdCollapsePanelPropsBase<T = unknown> {
  /**
   * 折叠面板内容
   */
  content?: string | T;
  /**
   * 折叠面板内容，同 content
   */
  default?: string | T;
  /**
   * 面板头内容
   */
  header?: string | T;
  /**
   * 面板头的右侧区域，一般用于呈现面板操作
   */
  headerRightContent?: string | T;
  /**
   * 当前折叠面板展开图标，优先级大于 Collapse 的同名属性
   */
  expandIcon?: boolean | T;
}

export interface TdCollapseTriggerIconProps<E = MouseEvent> {
  togglePanel: (e: E) => void;
}

/**
 * Generic type for expandIcon render function
 * @template E - Event type (e.g., MouseEvent for native DOM, React.MouseEvent for React)
 * @template R - Return type (e.g., ReactNode for React, VNode for Vue)
 */
export type TdCollapseIconRenderFn<E = MouseEvent, R = unknown> = (p: TdCollapseTriggerIconProps<E>) => R;

// ─── Value codec: legacy string[] ↔ primitive string ────────────────────

/**
 * Normalize primitive value (string | string[] | undefined) to legacy string[].
 * Single mode: string → [string]
 * Multiple mode: string[] → string[]
 */
export function toLegacyValue(primitiveValue: string | string[] | undefined, type: 'single' | 'multiple'): string[] {
  if (
    primitiveValue === undefined ||
    primitiveValue === '' ||
    (Array.isArray(primitiveValue) && primitiveValue.length === 0)
  ) {
    return [];
  }
  if (type === 'single') {
    return [primitiveValue as string];
  }
  return primitiveValue as string[];
}

/**
 * Normalize legacy string[] to primitive value.
 * Single mode: [a, b] → first element (expandMutex limits to one)
 * Multiple mode: [a, b] → string array
 */
export function toPrimitiveValue(legacyValue: string[], type: 'single' | 'multiple'): string | string[] {
  if (type === 'single') {
    return legacyValue.length > 0 ? legacyValue[0] : '';
  }
  return legacyValue;
}
