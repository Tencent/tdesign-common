import type { TranslateOffset } from '../utils/image-viewer-transform.js';
import type { ImageScale } from './image-viewer.js';
import { clamp, isEqual } from '../es-toolkit.js';
import { calcResetRotation, mergeImageScale, zoomIn, zoomOut } from '../utils/image-viewer-transform.js';
import { imageViewerConstMap } from './image-viewer.js';

export type ImageViewerIndexTrigger = 'prev' | 'next' | 'current';

export interface ImageViewerControllerInit {
  total?: number;
  defaultIndex?: number;
  imageScale?: Partial<ImageScale>;
}

export interface ImageViewerControllerSnapshot {
  currentIndex: number;
  isMultiple: boolean;
  scale: number;
  rotate: number;
  mirror: number;
  translate: TranslateOffset;
}

export type ImageViewerControllerChange =
  | {
      type: 'index';
      index: number;
      previous: number;
      trigger: ImageViewerIndexTrigger;
    }
  | {
      type: 'transform';
    }
  | {
      type: 'config';
    };

export interface ImageViewerZoomOptions {
  mouseOffsetX?: number;
  mouseOffsetY?: number;
}

export type ImageViewerControllerListener = (change: ImageViewerControllerChange) => void;

/**
 * DOM-facing action surface every framework adapter exposes to components.
 * Plain functions bound to a controller — identical across React/Vue/Svelte.
 */
export interface ImageViewerControllerActions {
  onPrev: () => void;
  onNext: () => void;
  onIndexChange: (index: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  resetScale: () => void;
  onRotate: () => void;
  resetRotate: () => void;
  onMirror: () => void;
  resetMirror: () => void;
  onDragStart: (event: MouseEvent | TouchEvent) => void;
  resetTranslate: () => void;
  onTouchStart: (event: TouchEvent) => void;
  onTouchMove: (event: TouchEvent) => void;
  onTouchEnd: () => void;
  resetTransform: () => void;
}

function getEventCoordinates(event: MouseEvent | TouchEvent): { pageX: number; pageY: number } | undefined {
  if ('touches' in event) {
    const touch = event.touches[0] ?? event.changedTouches[0];
    return touch ? { pageX: touch.pageX, pageY: touch.pageY } : undefined;
  }
  return { pageX: event.pageX, pageY: event.pageY };
}

function getPinchDistance(event: TouchEvent): number | undefined {
  if (event.touches.length !== 2) return undefined;
  const [first, second] = Array.from(event.touches);
  return Math.hypot(second.pageX - first.pageX, second.pageY - first.pageY);
}

/**
 * Create the DOM-facing actions for a controller. The returned object holds
 * stable identities for the controller's lifetime — safe as React memo deps.
 */
export function createImageViewerActions(
  // eslint-disable-next-line no-use-before-define
  controller: ImageViewerController
): ImageViewerControllerActions {
  return {
    onPrev: () => controller.onPrev(),
    onNext: () => controller.onNext(),
    onIndexChange: (index) => controller.onIndexChange(index),
    onZoomIn: () => controller.onZoomIn(),
    onZoomOut: () => controller.onZoomOut(),
    resetScale: () => controller.resetScale(),
    onRotate: () => controller.onRotate(),
    resetRotate: () => controller.resetRotate(),
    onMirror: () => controller.onMirror(),
    resetMirror: () => controller.resetMirror(),
    onDragStart(event) {
      if ('button' in event && event.button !== 0) return;
      const coordinates = getEventCoordinates(event);
      if (!coordinates) return;
      controller.beginDrag(coordinates.pageX, coordinates.pageY);
    },
    resetTranslate: () => controller.resetTranslate(),
    onTouchStart(event) {
      const distance = getPinchDistance(event);
      if (distance === undefined) return;
      event.preventDefault();
      controller.beginPinch(distance);
    },
    onTouchMove(event) {
      const distance = getPinchDistance(event);
      if (distance === undefined) return;
      event.preventDefault();
      controller.movePinch(distance);
    },
    onTouchEnd: () => controller.endPinch(),
    resetTransform: () => controller.resetTransform(),
  };
}

/**
 * Bind document-level drag tracking (move/end) for a controller. Returns an
 * unbind function; no-op when `document` is unavailable (SSR).
 */
export function bindImageViewerDragListeners(
  // eslint-disable-next-line no-use-before-define
  controller: ImageViewerController
): () => void {
  if (typeof document === 'undefined') return () => {};
  const abort = new AbortController();
  const { signal } = abort;
  const onMove = (event: Event) => {
    // These listeners sit on `document`, so every touch anywhere in the page
    // reaches them. Only a drag the viewer itself started may claim default
    // behaviour; otherwise preventDefault would cancel page scrolling.
    if (!controller.isDragging) return;
    const coordinates = getEventCoordinates(event as MouseEvent | TouchEvent);
    if (!coordinates) return;
    if ('touches' in event && event.cancelable) event.preventDefault();
    controller.moveDrag(coordinates.pageX, coordinates.pageY);
  };
  const onEnd = () => controller.endDrag();
  document.addEventListener('mousemove', onMove, { signal });
  document.addEventListener('touchmove', onMove, { passive: false, signal });
  document.addEventListener('mouseup', onEnd, { signal });
  document.addEventListener('mouseleave', onEnd, { signal });
  document.addEventListener('touchend', onEnd, { signal });
  document.addEventListener('touchcancel', onEnd, { signal });
  return () => abort.abort();
}

const zoomThrottleMs = 50;

function normalizeTotal(total: number): number {
  if (!Number.isFinite(total)) return 0;
  return Math.max(0, Math.floor(total));
}

/**
 * Framework-agnostic Image Viewer state controller.
 *
 * Owns the coupled index and transform rules. Framework adapters subscribe to
 * snapshots and wrap this controller with their reactive primitives. DOM pointer
 * actions live in {@link createImageViewerActions} /
 * {@link bindImageViewerDragListeners}.
 */
export class ImageViewerController {
  #total: number;

  #imageScale: Required<ImageScale>;

  #defaultScale: number;

  #snapshot: ImageViewerControllerSnapshot;

  #lastZoomAt: number | null = null;

  #pinchDistance: number | null = null;

  #drag:
    | {
        startX: number;
        startY: number;
        originX: number;
        originY: number;
      }
    | undefined;

  readonly #listeners = new Set<ImageViewerControllerListener>();

  constructor(init: ImageViewerControllerInit = {}) {
    this.#total = normalizeTotal(init.total ?? 0);
    this.#imageScale = mergeImageScale(init.imageScale);
    this.#defaultScale = clamp(this.#imageScale.defaultScale, this.#imageScale.min, this.#imageScale.max);
    this.#snapshot = {
      currentIndex: this.#clampIndex(init.defaultIndex ?? 0),
      isMultiple: this.#total > 1,
      scale: this.#defaultScale,
      rotate: 0,
      mirror: imageViewerConstMap.mirrorDefault,
      translate: { translateX: 0, translateY: 0 },
    };
  }

  getSnapshot(): ImageViewerControllerSnapshot {
    return this.#snapshot;
  }

  subscribe(listener: ImageViewerControllerListener): () => void {
    this.#listeners.add(listener);
    return () => {
      this.#listeners.delete(listener);
    };
  }

  setControlledIndex(index: number | undefined): void {
    if (index === undefined) return;
    this.#setIndex(index, 'current');
  }

  setTotal(total: number): void {
    const nextTotal = normalizeTotal(total);
    if (nextTotal === this.#total) return;

    const previousIndex = this.#snapshot.currentIndex;
    const previousMultiple = this.#snapshot.isMultiple;
    this.#total = nextTotal;
    const nextIndex = this.#clampIndex(previousIndex);
    const nextMultiple = nextTotal > 1;

    if (nextIndex !== previousIndex) {
      this.#snapshot = {
        ...this.#resetTransformSnapshot(),
        currentIndex: nextIndex,
        isMultiple: nextMultiple,
      };
      this.#notify({
        type: 'index',
        index: nextIndex,
        previous: previousIndex,
        trigger: 'current',
      });
      return;
    }

    if (nextMultiple !== previousMultiple) {
      this.#snapshot = { ...this.#snapshot, isMultiple: nextMultiple };
      this.#notify({ type: 'config' });
    }
  }

  setImageScale(imageScale?: Partial<ImageScale>): void {
    this.#imageScale = mergeImageScale(imageScale);
    this.#defaultScale = clamp(this.#imageScale.defaultScale, this.#imageScale.min, this.#imageScale.max);
    const scale = clamp(this.#snapshot.scale, this.#imageScale.min, this.#imageScale.max);
    if (scale === this.#snapshot.scale) return;
    this.#snapshot = { ...this.#snapshot, scale };
    this.#notify({ type: 'config' });
  }

  onPrev(): void {
    this.#setIndex(this.#snapshot.currentIndex - 1, 'prev');
  }

  onNext(): void {
    this.#setIndex(this.#snapshot.currentIndex + 1, 'next');
  }

  onIndexChange(index: number): void {
    this.#setIndex(index, 'current');
  }

  onZoomIn(options?: ImageViewerZoomOptions): void {
    this.#applyZoom('in', options);
  }

  onZoomOut(options?: ImageViewerZoomOptions): void {
    this.#applyZoom('out', options);
  }

  beginPinch(distance: number): void {
    if (!Number.isFinite(distance) || distance < 0) return;
    this.#pinchDistance = distance;
  }

  movePinch(distance: number): void {
    if (this.#pinchDistance === null || !Number.isFinite(distance) || distance < 0) return;
    const previous = this.#pinchDistance;
    this.#pinchDistance = distance;
    if (distance > previous) this.onZoomIn();
    else if (distance < previous) this.onZoomOut();
  }

  endPinch(): void {
    this.#pinchDistance = null;
  }

  beginDrag(pageX: number, pageY: number): void {
    if (!Number.isFinite(pageX) || !Number.isFinite(pageY)) return;
    this.#drag = {
      startX: pageX,
      startY: pageY,
      originX: this.#snapshot.translate.translateX,
      originY: this.#snapshot.translate.translateY,
    };
  }

  moveDrag(pageX: number, pageY: number): void {
    if (!this.#drag || !Number.isFinite(pageX) || !Number.isFinite(pageY)) return;
    const translate = {
      translateX: this.#drag.originX + pageX - this.#drag.startX,
      translateY: this.#drag.originY + pageY - this.#drag.startY,
    };
    if (
      translate.translateX === this.#snapshot.translate.translateX &&
      translate.translateY === this.#snapshot.translate.translateY
    ) {
      return;
    }
    this.#snapshot = { ...this.#snapshot, translate };
    this.#notify({ type: 'transform' });
  }

  endDrag(): void {
    this.#drag = undefined;
  }

  /** Whether a drag started by the viewer is still tracking the pointer. */
  get isDragging(): boolean {
    return this.#drag !== undefined;
  }

  onRotate(): void {
    this.#snapshot = {
      ...this.#snapshot,
      rotate: this.#snapshot.rotate + imageViewerConstMap.rotateDeg,
    };
    this.#notify({ type: 'transform' });
  }

  onMirror(): void {
    this.#snapshot = {
      ...this.#snapshot,
      mirror: this.#snapshot.mirror > 0 ? -1 : 1,
    };
    this.#notify({ type: 'transform' });
  }

  resetScale(): void {
    this.#lastZoomAt = null;
    if (this.#snapshot.scale === this.#defaultScale) return;
    this.#snapshot = { ...this.#snapshot, scale: this.#defaultScale };
    this.#notify({ type: 'transform' });
  }

  resetRotate(): void {
    const adjusted = calcResetRotation(this.#snapshot.rotate);
    if (adjusted === 0) return;
    this.#snapshot = {
      ...this.#snapshot,
      rotate: this.#snapshot.rotate - adjusted,
    };
    this.#notify({ type: 'transform' });
  }

  resetMirror(): void {
    if (this.#snapshot.mirror === imageViewerConstMap.mirrorDefault) return;
    this.#snapshot = {
      ...this.#snapshot,
      mirror: imageViewerConstMap.mirrorDefault,
    };
    this.#notify({ type: 'transform' });
  }

  resetTranslate(): void {
    this.endDrag();
    if (this.#snapshot.translate.translateX === 0 && this.#snapshot.translate.translateY === 0) {
      return;
    }
    this.#snapshot = {
      ...this.#snapshot,
      translate: { translateX: 0, translateY: 0 },
    };
    this.#notify({ type: 'transform' });
  }

  resetTransform(): void {
    const next = this.#resetTransformSnapshot();
    if (isEqual(next, this.#snapshot)) return;
    this.#snapshot = next;
    this.#notify({ type: 'transform' });
  }

  #setIndex(index: number, trigger: ImageViewerIndexTrigger): void {
    const nextIndex = this.#clampIndex(index);
    const previous = this.#snapshot.currentIndex;
    if (nextIndex === previous) return;

    this.#snapshot = {
      ...this.#resetTransformSnapshot(),
      currentIndex: nextIndex,
      isMultiple: this.#total > 1,
    };
    this.#notify({ type: 'index', index: nextIndex, previous, trigger });
  }

  #applyZoom(direction: 'in' | 'out', options?: ImageViewerZoomOptions): void {
    const now = Date.now();
    if (this.#lastZoomAt !== null && now - this.#lastZoomAt < zoomThrottleMs) return;
    this.#lastZoomAt = now;

    const result =
      direction === 'in'
        ? zoomIn(this.#snapshot.scale, this.#imageScale.step, this.#imageScale.min, this.#imageScale.max, {
            ...options,
            currentTranslate: this.#snapshot.translate,
          })
        : zoomOut(this.#snapshot.scale, this.#imageScale.step, this.#imageScale.min, this.#imageScale.max, {
            ...options,
            currentTranslate: this.#snapshot.translate,
          });
    if (result.newScale === this.#snapshot.scale) return;

    this.#snapshot = {
      ...this.#snapshot,
      scale: result.newScale,
      translate: result.zoomResult.newTranslate ?? this.#snapshot.translate,
    };
    this.#notify({ type: 'transform' });
  }

  #resetTransformSnapshot(): ImageViewerControllerSnapshot {
    this.endDrag();
    this.endPinch();
    this.#lastZoomAt = null;
    return {
      ...this.#snapshot,
      scale: this.#defaultScale,
      rotate: 0,
      mirror: imageViewerConstMap.mirrorDefault,
      translate: { translateX: 0, translateY: 0 },
    };
  }

  #clampIndex(index: number): number {
    if (this.#total <= 0 || !Number.isFinite(index)) return 0;
    return clamp(Math.floor(index), 0, this.#total - 1);
  }

  #notify(change: ImageViewerControllerChange): void {
    this.#listeners.forEach((listener) => listener(change));
  }
}
