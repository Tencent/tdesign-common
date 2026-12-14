export type BreakpointValue = number | Record<number, number>;

export type MasonryLayoutType = 'fixed-width' | 'fixed-both' | 'fixed-height' | 'free-size';

export type MasonryStrategy = 'shortest' | 'sequential';

export type MasonryKey = string | number;

export interface MasonrySizeItem {
  key: MasonryKey;
  width?: number;
  height?: number;
  measuredWidth?: number;
  measuredHeight?: number;
}

export interface MasonryRect {
  key: MasonryKey;
  index: number;
  column: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface MasonryLayoutResult {
  items: MasonryRect[];
  /** 容器总高度 */
  height: number;
  /** 是否仍有尺寸待测量的项 */
  pending: boolean;
}

export interface MasonryLayoutOptions {
  type?: MasonryLayoutType;
  strategy?: MasonryStrategy;
  containerWidth: number;
  column: number;
  gap: number;
}

/**
 * 从断点配置中解析出匹配当前容器宽度的值。
 * @param width 当前容器宽度
 * @param value 固定数值或断点配置对象
 * @param fallback 兜底值
 */
export function resolveBreakpointValue(width: number, value: BreakpointValue | undefined, fallback: number): number {
  if (value === undefined || value === null) {
    return fallback;
  }
  if (typeof value === 'number') {
    return value;
  }

  const breakpoints = Object.keys(value)
    .map(Number)
    .sort((a, b) => a - b);

  if (breakpoints.length === 0) {
    return fallback;
  }

  // 从大到小找到第一个 <= width 的断点
  for (let i = breakpoints.length - 1; i >= 0; i--) {
    if (breakpoints[i] <= width) {
      return value[breakpoints[i]];
    }
  }

  // 没有任何断点 <= width，兜底使用最小断点的值
  return value[breakpoints[0]];
}

const isPositive = (value: unknown): value is number => typeof value === 'number' && value > 0;

/** 规范化列数，保证为 >= 1 的整数 */
export function normalizeColumn(column: number): number {
  return Math.max(1, Math.floor(column) || 1);
}

/** 根据容器宽度、列数和间距计算单列宽度 */
export function getColumnWidth(containerWidth: number, column: number, gap: number): number {
  const count = normalizeColumn(column);
  return Math.max(0, (containerWidth - gap * (count - 1)) / count);
}

/**
 * 判断该项是否需要通过 DOM 测量获取尺寸。
 * - fixed-width：始终测量高度
 * - fixed-both：未声明 height 时测量高度
 * - free-size：未同时声明 width/height（无法得出宽高比）时测量高度
 * - fixed-height：始终测量宽度（未声明 height 时高度也取测量值）
 */
export function needMeasure(type: MasonryLayoutType = 'fixed-width', item: MasonrySizeItem): boolean {
  switch (type) {
    case 'fixed-both':
      return !isPositive(item.height);
    case 'free-size':
      return !(isPositive(item.width) && isPositive(item.height));
    default:
      return true;
  }
}

/** 计算列布局下单项的高度，无法确定时返回 undefined */
function resolveColumnItemHeight(
  type: MasonryLayoutType,
  item: MasonrySizeItem,
  columnWidth: number
): number | undefined {
  if (type === 'fixed-both' && isPositive(item.height)) {
    return item.height;
  }
  if (type === 'free-size' && isPositive(item.width) && isPositive(item.height)) {
    return (columnWidth * item.height) / item.width;
  }
  return item.measuredHeight;
}

function indexOfMin(list: number[]): number {
  let minIndex = 0;
  for (let i = 1; i < list.length; i++) {
    if (list[i] < list[minIndex]) minIndex = i;
  }
  return minIndex;
}

/**
 * 列布局（fixed-width / fixed-both / free-size）。
 * 每项宽度为单列宽，按 strategy 决定放入哪一列。
 */
export function computeColumnLayout(items: MasonrySizeItem[], options: MasonryLayoutOptions): MasonryLayoutResult {
  const { type = 'fixed-width', strategy = 'shortest', containerWidth, gap } = options;
  const column = normalizeColumn(options.column);
  const columnWidth = getColumnWidth(containerWidth, column, gap);
  const columnHeights: number[] = new Array(column).fill(0);
  let pending = false;

  const rects = items.map<MasonryRect>((item, index) => {
    const resolvedHeight = resolveColumnItemHeight(type, item, columnWidth);
    if (resolvedHeight === undefined) pending = true;
    const height = resolvedHeight ?? 0;

    const col = strategy === 'sequential' ? index % column : indexOfMin(columnHeights);
    const rect: MasonryRect = {
      key: item.key,
      index,
      column: col,
      x: col * (columnWidth + gap),
      y: columnHeights[col],
      width: columnWidth,
      height,
    };
    columnHeights[col] += height + gap;
    return rect;
  });

  const height = rects.length ? Math.max(0, Math.max(...columnHeights) - gap) : 0;
  return { items: rects, height, pending };
}

/** 换行判断的容差，避免测量得到的亚像素误差导致误换行 */
const ROW_WRAP_TOLERANCE = 0.01;

/**
 * 行布局（fixed-height）。
 * 每项高度取 height（未声明时取测量高度），宽度取测量宽度且不超过容器宽度；
 * 从左到右依次排列，放不下时换行，行末空白保留；
 * 行高取该行各项高度的最大值，各项顶部对齐。
 * rect.column 为该项在行内的序号；column、strategy 在该模式下不生效。
 */
export function computeRowLayout(items: MasonrySizeItem[], options: MasonryLayoutOptions): MasonryLayoutResult {
  const { containerWidth, gap } = options;
  const rects: MasonryRect[] = [];
  let pending = false;
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  let indexInRow = 0;

  items.forEach((item, index) => {
    const resolvedHeight = isPositive(item.height) ? item.height : item.measuredHeight;
    if (resolvedHeight === undefined || item.measuredWidth === undefined) pending = true;
    const height = resolvedHeight ?? 0;
    const width = Math.min(item.measuredWidth ?? 0, containerWidth);

    if (indexInRow > 0 && x + width > containerWidth + ROW_WRAP_TOLERANCE) {
      y += rowHeight + gap;
      x = 0;
      rowHeight = 0;
      indexInRow = 0;
    }

    rects.push({ key: item.key, index, column: indexInRow, x, y, width, height });
    x += width + gap;
    rowHeight = Math.max(rowHeight, height);
    indexInRow += 1;
  });

  return { items: rects, height: rects.length ? y + rowHeight : 0, pending };
}

/** 根据 type 分发到列布局或行布局 */
export function computeMasonryLayout(items: MasonrySizeItem[], options: MasonryLayoutOptions): MasonryLayoutResult {
  if (options.type === 'fixed-height') {
    return computeRowLayout(items, options);
  }
  return computeColumnLayout(items, options);
}
