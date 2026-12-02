export type BreakpointValue = number | Record<number, number>;

export type MasonryLayoutType = 'fixed-width' | 'fixed-both' | 'fixed-height' | 'free-size';

export type MasonryStrategy = 'shortest' | 'sequential';

export type MasonryKey = string | number;

export interface MasonrySizeItem {
  key: MasonryKey;
  width?: number;
  height?: number;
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
 * 判断该项是否需要通过 DOM 测量获取高度。
 * - fixed-width：始终测量
 * - fixed-both：未声明 height 时测量
 * - free-size：未同时声明 width/height（无法得出宽高比）时测量
 * - fixed-height：按宽高比计算，不测量
 */
export function needMeasure(type: MasonryLayoutType = 'fixed-width', item: MasonrySizeItem): boolean {
  switch (type) {
    case 'fixed-both':
      return !isPositive(item.height);
    case 'free-size':
      return !(isPositive(item.width) && isPositive(item.height));
    case 'fixed-height':
      return false;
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

/**
 * 行布局（fixed-height），即 justified 布局。
 * column：每行的项数
 * 宽度按宽高比分配并铺满整行
 * 未声明宽高的项按 1:1 处理
 * strategy 在该模式下不生效。
 */
export function computeRowLayout(items: MasonrySizeItem[], options: MasonryLayoutOptions): MasonryLayoutResult {
  const { containerWidth, gap } = options;
  const perRow = normalizeColumn(options.column);
  const ratios = items.map((item) =>
    isPositive(item.width) && isPositive(item.height) ? item.width / item.height : 1
  );
  const rects: MasonryRect[] = [];
  let y = 0;
  let prevRowHeight: number | undefined;

  for (let start = 0; start < items.length; start += perRow) {
    const end = Math.min(start + perRow, items.length);
    const count = end - start;
    let ratioSum = 0;
    for (let i = start; i < end; i++) ratioSum += ratios[i];

    let rowHeight: number;
    if (count === perRow) {
      rowHeight = Math.max(0, containerWidth - gap * (count - 1)) / ratioSum;
    } else {
      // 末行：按满行时的平均宽高比估算行高，并不超过上一行
      const ideal = Math.max(0, containerWidth - gap * (perRow - 1)) / ((ratioSum / count) * perRow);
      rowHeight = prevRowHeight === undefined ? ideal : Math.min(ideal, prevRowHeight);
    }

    let x = 0;
    for (let i = start; i < end; i++) {
      const width = rowHeight * ratios[i];
      rects.push({ key: items[i].key, index: i, column: i - start, x, y, width, height: rowHeight });
      x += width + gap;
    }

    y += rowHeight + gap;
    prevRowHeight = rowHeight;
  }

  return { items: rects, height: rects.length ? Math.max(0, y - gap) : 0, pending: false };
}

/** 根据 type 分发到列布局或行布局 */
export function computeMasonryLayout(items: MasonrySizeItem[], options: MasonryLayoutOptions): MasonryLayoutResult {
  if (options.type === 'fixed-height') {
    return computeRowLayout(items, options);
  }
  return computeColumnLayout(items, options);
}
