export type TdAlertTheme = 'success' | 'info' | 'warning' | 'error';

/** Where the alert's action region sits relative to the content column. */
export type TdAlertActionsPlacement = 'end' | 'bottom';

export interface TdAlertActionsMetrics {
  /** Natural (shrink-to-fit) width of the actions region, in px. */
  actionsWidth?: number | null;
  /** Width of the content column the actions share with the message, in px. */
  containerWidth?: number | null;
}

function isUsableWidth(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

/**
 * Folding rule for the alert action region.
 *
 * Both widths start out unknown: SSR has no layout and the first client frame
 * has not measured yet. Unknown width is `end` — the shape the alert has always
 * had — so nothing moves until a real measurement says the actions crowd the
 * message (`actionsWidth > containerWidth / 3`), at which point they drop to
 * their own line. Returning `end` for the default is what keeps the first paint
 * from showing a folded layout that the measurement then undoes.
 *
 * Pure numbers only: the three Facades measure the DOM and write the result
 * back; nothing here touches an element.
 */
export function resolveAlertActionsPlacement(
  metrics: TdAlertActionsMetrics = {},
  wrapDivisor: number = 3
): TdAlertActionsPlacement {
  const { actionsWidth, containerWidth } = metrics;

  if (!isUsableWidth(actionsWidth) || !isUsableWidth(containerWidth)) {
    return 'end';
  }

  return actionsWidth > containerWidth / wrapDivisor ? 'bottom' : 'end';
}

export interface TdAlertPropsBase<T = unknown> {
  /** 组件风格，默认 info */
  theme?: TdAlertTheme;
  /** 标题 */
  title?: string | T;
  /** 内容 */
  message?: string | T | Array<string | T>;
  /** 图标。false = 隐藏图标；T = 自定义图标；不传则使用主题默认图标 */
  icon?: false | T;
  /** 关闭按钮。true = 显示默认关闭图标；函数 = 自定义；false = 不显示 */
  closeBtn?: boolean | (() => T);
  /** 折叠行数。0 表示不折叠 */
  maxLine?: number;
  /** 跟在内容后的操作区。宽过内容列 1/3 时自动折到底部 */
  operation?: T;
  /** 关闭按钮点击时触发 */
  onClose?: (context: { e: MouseEvent }) => void;
  /** 告警关闭动画结束后触发 */
  onClosed?: (context: { e: TransitionEvent }) => void;
}
