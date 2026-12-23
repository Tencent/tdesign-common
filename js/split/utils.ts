export type SplitPanelSize = number | string | 'auto';

export interface SplitPanelSizeOption {
  min?: number;
  max?: number;
}

export interface SplitPoint {
  x: number;
  y: number;
}

export interface SplitRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SplitDividerTarget {
  vertical: boolean;
  rect?: SplitRect | null;
  sizes: number[];
  splitSize?: number;
  isDividerResizable?: (index: number) => boolean;
}

export interface SplitDragControllerOptions {
  getElement: () => HTMLElement | null;
  getVertical: () => boolean;
  getLazy: () => boolean;
  getSplitSize: () => number;
  getSizes: () => number[];
  getPreviewSizes: () => number[];
  setSizes: (sizes: number[]) => void;
  setPreviewSizes: (sizes: number[]) => void;
  getResizedSizes: (index: number, offset: number, sourceSizes: number[]) => number[];
  isDividerResizable: (index: number) => boolean;
  onResizeStart?: (sizes: number[]) => void;
  onResize?: (sizes: number[]) => void;
  onResizeEnd?: (sizes: number[]) => void;
  onDraggingChange?: (index: number) => void;
  setLinkedHighlight: (index: number, highlighted: boolean) => void;
}

export interface SplitDragController {
  element: HTMLElement | null;
  vertical: boolean;
  splitSize: number;
  sizes: number[];
  isDividerResizable: (index: number) => boolean;
  setLinkedHighlight: (index: number, highlighted: boolean) => void;
  start: (index: number, point: SplitPoint) => boolean;
  move: (point: SplitPoint) => void;
  end: () => void;
  isLinked: () => boolean;
  hover: (index: number, point: SplitPoint) => boolean;
  leave: (index: number) => void;
  clear: () => void;
  isDragging: () => boolean;
  getDraggingIndex: () => number;
  syncAfterResize: () => void;
  resizeByKeyboard: (index: number, key: string) => boolean;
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

export const getSplitClientPoint = (event: MouseEvent | TouchEvent): SplitPoint => {
  const touchEvent = event as TouchEvent;
  const point = touchEvent.touches?.[0] || touchEvent.changedTouches?.[0] || (event as MouseEvent);
  return { x: point?.clientX ?? 0, y: point?.clientY ?? 0 };
};

export const getSplitEventPoint = (event: MouseEvent | TouchEvent, vertical: boolean) => {
  const point = getSplitClientPoint(event);
  return vertical ? point.y : point.x;
};

export const getSplitDividerCoordinate = (
  rect: SplitRect | null | undefined,
  sizes: number[],
  index: number,
  vertical: boolean
): number | undefined => {
  if (!rect || index < 0 || index >= sizes.length - 1) return undefined;
  const offset = sizes.slice(0, index + 1).reduce((sum, size) => sum + size, 0);
  return (vertical ? rect.top : rect.left) + offset;
};

export const findSplitLinkedDividerIndex = (
  point: SplitPoint,
  primaryVertical: boolean,
  primarySplitSize: number,
  target: SplitDividerTarget
): number | undefined => {
  if (target.vertical === primaryVertical) return undefined;
  const rect = target.rect;
  if (!rect) return undefined;
  const tolerance = Math.max(primarySplitSize, target.splitSize ?? 0) / 2;
  if (
    point.x < rect.left - tolerance ||
    point.x > rect.right + tolerance ||
    point.y < rect.top - tolerance ||
    point.y > rect.bottom + tolerance
  ) {
    return undefined;
  }
  const normalCoordinate = primaryVertical ? point.x : point.y;
  for (let index = 0; index < target.sizes.length - 1; index += 1) {
    if (target.isDividerResizable && !target.isDividerResizable(index)) continue;
    const coordinate = getSplitDividerCoordinate(rect, target.sizes, index, target.vertical);
    if (coordinate !== undefined && Math.abs(normalCoordinate - coordinate) <= tolerance) return index;
  }
  return undefined;
};

const splitDragControllers = new Set<SplitDragController>();

const linkedDragHandlers = new WeakMap<
  SplitDragController,
  {
    startLinked: (index: number, point: SplitPoint) => boolean;
    moveLinked: (point: SplitPoint) => void;
    endLinked: () => void;
  }
>();

export const registerSplitDragInstance = (controller: SplitDragController) => {
  splitDragControllers.add(controller);
  return () => {
    splitDragControllers.delete(controller);
  };
};

const getRelatedSplitDragControllers = (owner: SplitDragController) => {
  const ownerElement = owner.element;
  if (!ownerElement) return [];
  const related: SplitDragController[] = [];
  splitDragControllers.forEach((controller) => {
    if (controller === owner || !controller.element) return;
    if (ownerElement.contains(controller.element) || controller.element.contains(ownerElement))
      related.push(controller);
  });
  return related;
};

interface SplitLinkedTarget {
  controller: SplitDragController;
  index: number;
}

const findSplitLinkedTargets = (point: SplitPoint, owner: SplitDragController): SplitLinkedTarget[] => {
  const targets: SplitLinkedTarget[] = [];
  getRelatedSplitDragControllers(owner).forEach((controller) => {
    const index = findSplitLinkedDividerIndex(point, owner.vertical, owner.splitSize, {
      vertical: controller.vertical,
      rect: controller.element?.getBoundingClientRect(),
      sizes: controller.sizes,
      splitSize: controller.splitSize,
      isDividerResizable: controller.isDividerResizable,
    });
    if (index !== undefined) targets.push({ controller, index });
  });
  return targets;
};

export const createSplitDragController = (options: SplitDragControllerOptions): SplitDragController => {
  let draggingIndex = -1;
  let dragStartPoint = 0;
  let dragLastPoint = 0;
  let dragStartSizes: number[] = [];
  let linkedTargets: SplitLinkedTarget[] = [];
  let hoverTargets: SplitLinkedTarget[] = [];
  let ownerHoverIndex = -1;
  let ownerDragIndex = -1;

  const getAxisPoint = (point: SplitPoint) => (options.getVertical() ? point.y : point.x);

  const beginDragging = (index: number, point: SplitPoint) => {
    if (!options.isDividerResizable(index) || draggingIndex >= 0) return false;
    const currentSizes = [...options.getSizes()];
    draggingIndex = index;
    options.onDraggingChange?.(index);
    dragStartPoint = getAxisPoint(point);
    dragLastPoint = dragStartPoint;
    dragStartSizes = [...currentSizes];
    options.setPreviewSizes([...currentSizes]);
    options.onResizeStart?.([...currentSizes]);
    return true;
  };

  const moveDragging = (point: SplitPoint) => {
    if (draggingIndex < 0) return;
    dragLastPoint = getAxisPoint(point);
    const offset = dragLastPoint - dragStartPoint;
    const nextSizes = options.getResizedSizes(draggingIndex, offset, dragStartSizes);
    if (options.getLazy()) options.setPreviewSizes(nextSizes);
    else options.setSizes(nextSizes);
    options.onResize?.([...nextSizes]);
  };

  const finishDragging = () => {
    if (draggingIndex < 0) return;
    const lazy = options.getLazy();
    const finalSizes = lazy ? [...options.getPreviewSizes()] : [...options.getSizes()];
    if (lazy) options.setSizes([...finalSizes]);
    draggingIndex = -1;
    options.onDraggingChange?.(-1);
    options.setPreviewSizes([]);
    options.onResizeEnd?.([...finalSizes]);
  };

  const setTargetsHighlight = (targets: SplitLinkedTarget[], highlighted: boolean) => {
    targets.forEach(({ controller, index }) => controller.setLinkedHighlight(index, highlighted));
  };

  const clearHover = () => {
    if (ownerHoverIndex >= 0) {
      options.setLinkedHighlight(ownerHoverIndex, false);
      ownerHoverIndex = -1;
    }
    setTargetsHighlight(hoverTargets, false);
    hoverTargets = [];
  };

  const clearDrag = () => {
    const targets = linkedTargets;
    linkedTargets = [];
    if (ownerDragIndex >= 0) {
      options.setLinkedHighlight(ownerDragIndex, false);
      ownerDragIndex = -1;
    }
    setTargetsHighlight(targets, false);
    return targets;
  };

  const controller: SplitDragController = {
    get element() {
      return options.getElement();
    },
    get vertical() {
      return options.getVertical();
    },
    get splitSize() {
      return options.getSplitSize();
    },
    get sizes() {
      return options.getSizes();
    },
    isDividerResizable: options.isDividerResizable,
    setLinkedHighlight: options.setLinkedHighlight,
    start(index: number, point: SplitPoint) {
      clearHover();
      clearDrag();
      if (!beginDragging(index, point)) return false;
      findSplitLinkedTargets(point, controller).forEach(({ controller: target, index: targetIndex }) => {
        if (linkedDragHandlers.get(target)?.startLinked(targetIndex, point)) {
          linkedTargets.push({ controller: target, index: targetIndex });
        }
      });
      if (linkedTargets.length) {
        ownerDragIndex = index;
        options.setLinkedHighlight(index, true);
        setTargetsHighlight(linkedTargets, true);
      }
      return true;
    },
    move(point: SplitPoint) {
      moveDragging(point);
      linkedTargets.forEach(({ controller: target }) => linkedDragHandlers.get(target)?.moveLinked(point));
    },
    end() {
      const targets = clearDrag();
      targets.forEach(({ controller: target }) => linkedDragHandlers.get(target)?.endLinked());
      finishDragging();
    },
    isLinked: () => linkedTargets.length > 0,
    hover(index: number, point: SplitPoint) {
      clearHover();
      const targets = findSplitLinkedTargets(point, controller);
      if (!targets.length) return false;
      ownerHoverIndex = index;
      options.setLinkedHighlight(index, true);
      hoverTargets = targets;
      setTargetsHighlight(targets, true);
      return true;
    },
    leave(index: number) {
      if (ownerHoverIndex === index) clearHover();
    },
    clear() {
      clearHover();
      clearDrag();
    },
    isDragging: () => draggingIndex >= 0,
    getDraggingIndex: () => draggingIndex,
    syncAfterResize() {
      if (draggingIndex < 0) return;
      const sourceSizes = options.getLazy() ? options.getPreviewSizes() : options.getSizes();
      dragStartSizes = [...sourceSizes];
      dragStartPoint = dragLastPoint;
    },
    resizeByKeyboard(index: number, key: string) {
      const vertical = options.getVertical();
      const decreaseKey = vertical ? 'ArrowUp' : 'ArrowLeft';
      const increaseKey = vertical ? 'ArrowDown' : 'ArrowRight';
      if (![decreaseKey, increaseKey].includes(key) || !options.isDividerResizable(index)) return false;
      const offset = key === increaseKey ? 10 : -10;
      const currentSizes = [...options.getSizes()];
      options.onResizeStart?.([...currentSizes]);
      const nextSizes = options.getResizedSizes(index, offset, currentSizes);
      options.setSizes(nextSizes);
      options.onResize?.([...nextSizes]);
      options.onResizeEnd?.([...nextSizes]);
      return true;
    },
  };
  linkedDragHandlers.set(controller, {
    startLinked: beginDragging,
    moveLinked: moveDragging,
    endLinked: finishDragging,
  });
  return controller;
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
