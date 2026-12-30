/**
 * Popup 组件共享基础类型
 *
 * 12 方位 placement 值：
 * top | top-left | top-right | bottom | bottom-left | bottom-right |
 * left | left-top | left-bottom | right | right-top | right-bottom
 */
export type TdPopupPlacement =
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'left'
  | 'left-top'
  | 'left-bottom'
  | 'right'
  | 'right-top'
  | 'right-bottom';

/**
 * Popup 触发方式
 * hover / focus → Tooltip primitive（hover 行为对齐）
 * click / mousedown / context-menu → Popover primitive
 */
export type TdPopupTriggerType = 'hover' | 'click' | 'focus' | 'mousedown' | 'context-menu';

export interface TdPopupVisibleChangeContext {
  /** 触发来源 */
  trigger: string;
  /** 原始事件 */
  e?: Event;
}

export interface TdPopupPropsBase<T> {
  /**
   * 浮层里面的内容
   */
  content?: string | T;
  /**
   * 挂载节点。CSS 选择器或返回 DOM 节点的函数
   * @default 'body'
   */
  attach?: string | (() => Element | null);
  /**
   * 延迟显示/隐藏的时间，单位：毫秒。数组格式 [showDelay, hideDelay]
   * 仅在 hover / focus 场景生效
   */
  delay?: number | [number, number];
  /**
   * 是否在关闭时销毁浮层内容（已废弃：关闭后总是销毁，传 `true` / `false` 均无效果）。
   *
   * @deprecated 关闭后的卸载交给原语 Presence，传 `true` 或 `false` 都不再改变行为。
   * `false` 原先会 `forceMount`，定位壳在关闭后仍留在页面上。该 prop 将移除。
   */
  destroyOnClose?: boolean;
  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;
  /**
   * 浮层隐藏时是否隐藏空白浮层
   */
  hideEmptyPopup?: boolean;
  /**
   * 浮层外层样式类名
   */
  overlayClassName?: string;
  /**
   * 浮层内层样式类名
   */
  overlayInnerClassName?: string;
  /**
   * 浮层内层样式
   */
  overlayInnerStyle?: Record<string, string>;
  /**
   * 浮层外层样式
   */
  overlayStyle?: Record<string, string>;
  /**
   * 浮层位置
   * @default 'top'
   */
  placement?: TdPopupPlacement;
  // 说明：legacy `popperOptions`（Popper.js 初始化选项）有意不暴露。
  // 三端底层已切换为 floating-ui（reka-ui / radix-ui / bits-ui），popper.js 的
  // `modifiers` 数组与 `onFirstUpdate` 等配置没有无损等价映射；定位定制请使用
  // `placement` 或 Parts/Content 的 `side` / `align` / `sideOffset` /
  // `collisionPadding` / `avoidCollisions` 等原生选项。
  /**
   * 是否显示箭头
   * @default false
   */
  showArrow?: boolean;
  /**
   * 触发方式
   * @default 'hover'
   */
  trigger?: TdPopupTriggerType;
  /**
   * 触发元素（浮层锚点）。
   * - 不传：以默认插槽内容作为触发元素（主路径）
   * - 字符串：作为 CSS 选择器，锚定页面中已存在的 DOM 元素（此时不再把插槽内容渲染为触发体）
   * - Element / 返回 Element 的函数：以该元素作为浮层锚点
   * @default undefined（使用默认插槽内容）
   */
  triggerElement?: string | Element | (() => Element | null);
  /**
   * 是否显示浮层（受控）
   */
  visible?: boolean;
  /**
   * 是否默认显示浮层（非受控）
   * @default false
   */
  defaultVisible?: boolean;
  /**
   * v-model 支持
   */
  modelValue?: boolean;
  /**
   * 浮层层级
   * @default 5500
   */
  zIndex?: number;
  /**
   * 浮层出现/隐藏时触发
   */
  onVisibleChange?: (visible: boolean, context: TdPopupVisibleChangeContext) => void;
  /**
   * 浮层内容点击时触发
   */
  onOverlayClick?: (context: { e: MouseEvent }) => void;
  /**
   * 浮层内容滚动时触发
   *
   * 滚动容器发出的是 `scroll`（`Event`），不是 `wheel` 事件。
   */
  onScroll?: (context: { e: Event }) => void;
  /**
   * 浮层内容滚动触底时触发
   */
  onScrollToBottom?: (context: { e: Event }) => void;
}

/**
 * 浮层相对触发元素的方位（主方向）
 */
export type TdPopupSide = 'top' | 'bottom' | 'left' | 'right';

/**
 * 浮层在主方向上的对齐方式
 */
export type TdPopupAlign = 'start' | 'center' | 'end';

/**
 * placement 解析后的 side + align 组合
 */
export interface TdPopupPlacementSideAlign {
  side: TdPopupSide;
  align: TdPopupAlign;
}

/**
 * 12 方位 placement 值 → { side, align } 映射（框架无关纯数据）
 */
export const popupPlacementMap: Record<TdPopupPlacement, TdPopupPlacementSideAlign> = {
  top: { side: 'top', align: 'center' },
  'top-left': { side: 'top', align: 'start' },
  'top-right': { side: 'top', align: 'end' },
  bottom: { side: 'bottom', align: 'center' },
  'bottom-left': { side: 'bottom', align: 'start' },
  'bottom-right': { side: 'bottom', align: 'end' },
  left: { side: 'left', align: 'center' },
  'left-top': { side: 'left', align: 'start' },
  'left-bottom': { side: 'left', align: 'end' },
  right: { side: 'right', align: 'center' },
  'right-top': { side: 'right', align: 'start' },
  'right-bottom': { side: 'right', align: 'end' },
};
