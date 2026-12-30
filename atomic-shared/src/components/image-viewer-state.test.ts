// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindImageViewerDragListeners, createImageViewerActions, ImageViewerController } from './image-viewer-state.js';

describe('ImageViewerController', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(1_000);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('navigates within bounds and reports the actual trigger', () => {
    const controller = new ImageViewerController({ total: 3 });
    const changes: Array<{ index: number; trigger: string }> = [];

    controller.subscribe((change) => {
      if (change.type === 'index') changes.push(change);
    });

    controller.onPrev();
    controller.onNext();
    controller.onNext();
    controller.onNext();
    controller.onIndexChange(-10);

    expect(changes).toEqual([
      { type: 'index', index: 1, previous: 0, trigger: 'next' },
      { type: 'index', index: 2, previous: 1, trigger: 'next' },
      { type: 'index', index: 0, previous: 2, trigger: 'current' },
    ]);
    expect(controller.getSnapshot().currentIndex).toBe(0);
  });

  it('synchronizes external index and clamps when total shrinks', () => {
    const controller = new ImageViewerController({ total: 5, defaultIndex: 3 });
    const triggers: string[] = [];
    controller.subscribe((change) => {
      if (change.type === 'index') triggers.push(change.trigger);
    });

    controller.setControlledIndex(4);
    controller.setTotal(2);

    expect(controller.getSnapshot().currentIndex).toBe(1);
    expect(controller.getSnapshot().isMultiple).toBe(true);
    expect(triggers).toEqual(['current', 'current']);

    controller.setTotal(1);
    expect(controller.getSnapshot().isMultiple).toBe(false);
  });

  it('uses a leading-only 50ms zoom gate', () => {
    const controller = new ImageViewerController({ total: 1 });

    controller.onZoomIn();
    controller.onZoomIn();
    expect(controller.getSnapshot().scale).toBe(1.2);

    vi.advanceTimersByTime(49);
    controller.onZoomOut();
    expect(controller.getSnapshot().scale).toBe(1.2);

    vi.advanceTimersByTime(1);
    controller.onZoomOut();
    expect(controller.getSnapshot().scale).toBe(1);
  });

  it('applies zoom compensation directly to translate', () => {
    const controller = new ImageViewerController({ total: 1 });
    controller.beginDrag(0, 0);
    controller.moveDrag(10, 20);
    controller.endDrag();

    controller.onZoomIn({ mouseOffsetX: 100, mouseOffsetY: 50 });

    expect(controller.getSnapshot().translate.translateX).toBeCloseTo(-8);
    expect(controller.getSnapshot().translate.translateY).toBeCloseTo(14);
  });

  it('converts pinch distance changes into throttled zoom actions', () => {
    const controller = new ImageViewerController({ total: 1 });

    controller.beginPinch(100);
    controller.movePinch(120);
    expect(controller.getSnapshot().scale).toBe(1.2);

    vi.advanceTimersByTime(50);
    controller.movePinch(90);
    expect(controller.getSnapshot().scale).toBe(1);

    controller.endPinch();
    vi.advanceTimersByTime(50);
    controller.movePinch(120);
    expect(controller.getSnapshot().scale).toBe(1);
  });

  it('owns drag sessions and reset ends the active drag', () => {
    const controller = new ImageViewerController({ total: 1 });

    controller.beginDrag(5, 10);
    controller.moveDrag(15, 30);
    expect(controller.getSnapshot().translate).toEqual({
      translateX: 10,
      translateY: 20,
    });

    controller.resetTransform();
    controller.moveDrag(100, 100);

    expect(controller.getSnapshot().translate).toEqual({
      translateX: 0,
      translateY: 0,
    });
  });

  it('resets transform when the index actually changes', () => {
    const controller = new ImageViewerController({ total: 2 });

    controller.onRotate();
    controller.onMirror();
    controller.onZoomIn();
    controller.beginDrag(0, 0);
    controller.moveDrag(10, 20);
    controller.endDrag();
    controller.onNext();

    expect(controller.getSnapshot()).toMatchObject({
      currentIndex: 1,
      scale: 1,
      rotate: 0,
      mirror: 1,
      translate: { translateX: 0, translateY: 0 },
    });
  });

  it('updates scale config by clamping without resetting translate', () => {
    const controller = new ImageViewerController({
      total: 1,
      imageScale: { max: 3, defaultScale: 2 },
    });
    controller.beginDrag(0, 0);
    controller.moveDrag(10, 20);
    controller.endDrag();

    controller.setImageScale({
      max: 1.5,
      min: 0.5,
      step: 0.1,
      defaultScale: 1.25,
    });

    expect(controller.getSnapshot().scale).toBe(1.5);
    expect(controller.getSnapshot().translate).toEqual({
      translateX: 10,
      translateY: 20,
    });

    controller.resetScale();
    expect(controller.getSnapshot().scale).toBe(1.25);
  });

  it('notifies subscribers only when observable state changes', () => {
    const controller = new ImageViewerController({ total: 1 });
    const listener = vi.fn();
    const unsubscribe = controller.subscribe(listener);

    controller.onPrev();
    controller.onIndexChange(0);
    controller.endDrag();
    expect(listener).not.toHaveBeenCalled();

    controller.onRotate();
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    controller.onMirror();
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

function mouseEvent(init: { button?: number; pageX?: number; pageY?: number }): MouseEvent {
  return {
    button: init.button ?? 0,
    pageX: init.pageX ?? 0,
    pageY: init.pageY ?? 0,
  } as MouseEvent;
}

function touchEvent(touches: Array<{ pageX: number; pageY: number }>): TouchEvent {
  return {
    touches,
    changedTouches: touches,
    preventDefault: vi.fn(),
    cancelable: true,
  } as unknown as TouchEvent;
}

function dispatchMouse(type: string, pageX: number, pageY: number): void {
  const event = new MouseEvent(type, { bubbles: true });
  Object.defineProperty(event, 'pageX', { value: pageX });
  Object.defineProperty(event, 'pageY', { value: pageY });
  document.dispatchEvent(event);
}

function dispatchTouchMove(pageX: number, pageY: number): Event {
  const event = new Event('touchmove', { bubbles: true, cancelable: true });
  const touch = { pageX, pageY };
  Object.defineProperty(event, 'touches', { value: [touch] });
  Object.defineProperty(event, 'changedTouches', { value: [touch] });
  document.dispatchEvent(event);
  return event;
}

describe('createImageViewerActions', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(1_000);
  });

  afterEach(() => {
    vi.useRealTimers();
  });
  it('ignores non-primary mouse buttons and starts a left-button drag', () => {
    const controller = new ImageViewerController({ total: 1 });
    const actions = createImageViewerActions(controller);

    actions.onDragStart(mouseEvent({ button: 2, pageX: 10, pageY: 20 }));
    controller.moveDrag(30, 50);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 0, translateY: 0 });

    actions.onDragStart(mouseEvent({ button: 0, pageX: 10, pageY: 20 }));
    controller.moveDrag(30, 50);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 20, translateY: 30 });
  });

  it('converts two-finger pinch distance into zoom and no-ops a single touch', () => {
    const controller = new ImageViewerController({ total: 1 });
    const actions = createImageViewerActions(controller);
    const preventDefault = vi.fn();
    const oneFinger = touchEvent([{ pageX: 0, pageY: 0 }]);
    oneFinger.preventDefault = preventDefault;

    actions.onTouchStart(oneFinger);
    expect(preventDefault).not.toHaveBeenCalled();

    actions.onTouchStart(
      touchEvent([
        { pageX: 0, pageY: 0 },
        { pageX: 0, pageY: 100 },
      ])
    );
    actions.onTouchMove(
      touchEvent([
        { pageX: 0, pageY: 0 },
        { pageX: 0, pageY: 120 },
      ])
    );
    expect(controller.getSnapshot().scale).toBe(1.2);

    actions.onTouchEnd();
    vi.advanceTimersByTime(50);
    actions.onTouchMove(
      touchEvent([
        { pageX: 0, pageY: 0 },
        { pageX: 0, pageY: 80 },
      ])
    );
    expect(controller.getSnapshot().scale).toBe(1.2);
  });
});

describe('bindImageViewerDragListeners', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('tracks document pointer movement until unbind', () => {
    const controller = new ImageViewerController({ total: 1 });
    const actions = createImageViewerActions(controller);
    const unbind = bindImageViewerDragListeners(controller);

    actions.onDragStart(mouseEvent({ pageX: 5, pageY: 10 }));
    dispatchMouse('mousemove', 15, 30);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 10, translateY: 20 });

    dispatchMouse('mouseup', 15, 30);
    dispatchMouse('mousemove', 100, 100);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 10, translateY: 20 });

    unbind();
    actions.onDragStart(mouseEvent({ pageX: 0, pageY: 0 }));
    dispatchMouse('mousemove', 40, 40);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 10, translateY: 20 });
  });

  it('leaves page scrolling alone until the viewer starts a drag', () => {
    const controller = new ImageViewerController({ total: 1 });
    const actions = createImageViewerActions(controller);
    const unbind = bindImageViewerDragListeners(controller);

    const idle = dispatchTouchMove(5, 10);
    expect(idle.defaultPrevented).toBe(false);

    actions.onDragStart(touchEvent([{ pageX: 5, pageY: 10 }]));
    const dragging = dispatchTouchMove(5, 30);
    expect(dragging.defaultPrevented).toBe(true);
    expect(controller.getSnapshot().translate).toEqual({ translateX: 0, translateY: 20 });

    dispatchMouse('touchend', 5, 30);
    const afterDrag = dispatchTouchMove(5, 50);
    expect(afterDrag.defaultPrevented).toBe(false);

    unbind();
  });
});
