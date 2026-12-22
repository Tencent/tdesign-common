export type SplitPanelSize = number | string | 'auto';

export interface SplitPanelSizeOption {
  min?: number;
  max?: number;
}

export interface SplitPanelBounds {
  min: number;
  max: number;
}

export interface SplitPanelConfig {
  defaultSize?: SplitPanelSize;
  min?: SplitPanelSize;
  max?: SplitPanelSize;
  resizable?: boolean;
}

export const getSplitEventPoint = (event: MouseEvent | TouchEvent, vertical: boolean) => {
  const point = 'touches' in event ? event.touches[0] || event.changedTouches[0] : event;
  return vertical ? (point?.clientY ?? 0) : (point?.clientX ?? 0);
};

export const getSplitContainerSize = (container: HTMLElement | null | undefined, vertical: boolean) => {
  if (!container) return 0;
  const clientSize = vertical ? container.clientHeight : container.clientWidth;
  if (clientSize) return clientSize;
  const rect = container.getBoundingClientRect();
  const rectSize = vertical ? rect.height : rect.width;
  // 未渲染出 clientWidth/clientHeight 时按 border-box 估算内容区尺寸
  const style = typeof window !== 'undefined' ? window.getComputedStyle?.(container) : null;
  if (!style) return rectSize;
  const insets = vertical
    ? [style.paddingTop, style.paddingBottom, style.borderTopWidth, style.borderBottomWidth]
    : [style.paddingLeft, style.paddingRight, style.borderLeftWidth, style.borderRightWidth];
  const insetSize = insets.reduce((sum, value) => sum + (Number.parseFloat(value) || 0), 0);
  return Math.max(0, rectSize - insetSize);
};

export const parseSplitSize = (value: SplitPanelSize | undefined, total: number): number | undefined => {
  if (value === undefined || value === 'auto' || value === '') return undefined;
  if (typeof value === 'number') return value;
  const normalized = value.trim();
  if (normalized.endsWith('%')) {
    const percent = Number.parseFloat(normalized);
    return Number.isFinite(percent) ? (percent / 100) * total : undefined;
  }
  const result = Number.parseFloat(normalized);
  return Number.isFinite(result) ? result : undefined;
};

export const getSplitPanelBounds = (
  panel: Pick<SplitPanelConfig, 'min' | 'max'> | undefined,
  panelSize: SplitPanelSizeOption | undefined,
  total: number
): SplitPanelBounds => {
  const min = parseSplitSize(panel?.min ?? panelSize?.min, total) ?? 0;
  const max = parseSplitSize(panel?.max ?? panelSize?.max, total) ?? Number.POSITIVE_INFINITY;
  return { min: Math.max(0, min), max: Math.max(min, max) };
};

export const fitSplitSizes = (
  requestedSizes: SplitPanelSize[],
  total: number,
  bounds: SplitPanelBounds[]
): number[] => {
  if (!bounds.length) return [];

  const parsedSizes = requestedSizes.map((size) => parseSplitSize(size, total));
  const specifiedTotal = parsedSizes.reduce((sum, size) => sum + (size ?? 0), 0);
  const autoCount = parsedSizes.filter((size) => size === undefined).length;

  // 未指定尺寸的面板平分剩余空间；全部指定时按各自尺寸的比例缩放到容器大小，避免把差值都压到某个面板上
  const nextSizes = parsedSizes.map((size) => {
    if (size !== undefined) return size;
    return autoCount ? Math.max(0, total - specifiedTotal) / autoCount : 0;
  });
  if (!autoCount && specifiedTotal !== total) {
    for (let index = 0; index < nextSizes.length; index += 1) {
      nextSizes[index] = (specifiedTotal ? nextSizes[index] / specifiedTotal : 1 / nextSizes.length) * total;
    }
  }

  for (let index = 0; index < nextSizes.length; index += 1) {
    nextSizes[index] = Math.min(bounds[index].max, Math.max(bounds[index].min, nextSizes[index]));
  }

  let difference = total - nextSizes.reduce((sum, size) => sum + size, 0);
  for (let pass = 0; pass < nextSizes.length && Math.abs(difference) > 0.01; pass += 1) {
    const candidates: { size: number; index: number }[] = [];
    for (let index = 0; index < nextSizes.length; index += 1) {
      const size = nextSizes[index];
      if (difference > 0 ? size < bounds[index].max : size > bounds[index].min) {
        candidates.push({ size, index });
      }
    }
    if (!candidates.length) break;
    const share = difference / candidates.length;
    for (let i = 0; i < candidates.length; i += 1) {
      const { index } = candidates[i];
      const before = nextSizes[index];
      nextSizes[index] = Math.min(bounds[index].max, Math.max(bounds[index].min, nextSizes[index] + share));
      difference -= nextSizes[index] - before;
    }
  }

  return nextSizes.map((size) => Math.max(0, size));
};

export const getSplitDefaultSizes = (panels: Pick<SplitPanelConfig, 'defaultSize'>[]): SplitPanelSize[] =>
  panels.map((panel) => panel?.defaultSize ?? 'auto');

export const normalizeSplitSizes = (sizes: SplitPanelSize[], count: number): SplitPanelSize[] =>
  Array.from({ length: count }, (_, index) => sizes[index] ?? 'auto');

export const getSplitGapTotal = (panelCount: number, gap = 0) => Math.max(0, gap) * Math.max(0, panelCount - 1);

export const getSplitAvailableSize = (containerSize: number, panelCount: number, gap = 0) =>
  Math.max(0, containerSize - getSplitGapTotal(panelCount, gap));

export const getSplitResizedSizes = (
  index: number,
  offset: number,
  sourceSizes: number[],
  total: number,
  panels: Pick<SplitPanelConfig, 'min' | 'max'>[],
  panelSize?: SplitPanelSizeOption
): number[] => {
  const previousBounds = getSplitPanelBounds(panels[index], panelSize, total);
  const nextBounds = getSplitPanelBounds(panels[index + 1], panelSize, total);
  const previousSize = sourceSizes[index];
  const nextSize = sourceSizes[index + 1];
  const minOffset = Math.max(previousBounds.min - previousSize, nextSize - nextBounds.max);
  const maxOffset = Math.min(previousBounds.max - previousSize, nextSize - nextBounds.min);
  const normalizedOffset = Math.min(maxOffset, Math.max(minOffset, offset));
  const nextSizes = [...sourceSizes];
  nextSizes[index] = previousSize + normalizedOffset;
  nextSizes[index + 1] = nextSize - normalizedOffset;
  return nextSizes;
};

export const isSplitDividerResizable = (
  previous?: Pick<SplitPanelConfig, 'resizable'>,
  next?: Pick<SplitPanelConfig, 'resizable'>
) => previous?.resizable !== false && next?.resizable !== false;
