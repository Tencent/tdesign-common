import { describe, it, expect } from 'vitest';
import {
  createSplitDragController,
  findSplitLinkedDividerIndex,
  fitSplitSizes,
  getSplitAvailableSize,
  getSplitClientPoint,
  getSplitDefaultSizes,
  getSplitDividerCoordinate,
  getSplitGapTotal,
  getSplitPanelBounds,
  getSplitResizedSizes,
  isSplitDividerResizable,
  normalizeSplitSizes,
  parseSplitSize,
  registerSplitDragInstance,
} from '../../../js/split/utils';

describe('split/utils', () => {
  describe('parseSplitSize', () => {
    it('解析数字、百分比和像素字符串', () => {
      expect(parseSplitSize(100, 600)).toBe(100);
      expect(parseSplitSize('50%', 600)).toBe(300);
      expect(parseSplitSize('120px', 600)).toBe(120);
    });

    it('忽略 auto、空值及非法值', () => {
      expect(parseSplitSize('auto', 600)).toBeUndefined();
      expect(parseSplitSize('', 600)).toBeUndefined();
      expect(parseSplitSize(undefined, 600)).toBeUndefined();
      expect(parseSplitSize('abc', 600)).toBeUndefined();
    });
  });

  describe('getSplitPanelBounds', () => {
    it('优先使用面板自身 min/max，并继承 panelSize 配置', () => {
      expect(getSplitPanelBounds({ min: '40%', max: 300 }, { min: 50, max: 500 }, 600)).toEqual({
        min: 240,
        max: 300,
      });
      expect(getSplitPanelBounds({}, { min: 50, max: 500 }, 600)).toEqual({ min: 50, max: 500 });
    });

    it('未指定 max 时上界为 Infinity，负数 min 归零', () => {
      expect(getSplitPanelBounds({ min: -10 }, undefined, 600)).toEqual({
        min: 0,
        max: Number.POSITIVE_INFINITY,
      });
    });
  });

  describe('fitSplitSizes', () => {
    it('没有面板时返回空数组', () => {
      expect(fitSplitSizes(['auto'], 600, [])).toEqual([]);
    });

    it('未指定尺寸的面板平分剩余空间', () => {
      const bounds = [
        { min: 0, max: Number.POSITIVE_INFINITY },
        { min: 0, max: Number.POSITIVE_INFINITY },
        { min: 0, max: Number.POSITIVE_INFINITY },
      ];
      expect(fitSplitSizes([100, '50%', 'auto'], 600, bounds)).toEqual([100, 300, 200]);
    });

    it('全部指定且溢出时按比例缩放', () => {
      const bounds = [
        { min: 0, max: Number.POSITIVE_INFINITY },
        { min: 0, max: Number.POSITIVE_INFINITY },
      ];
      const sizes = fitSplitSizes([400, 300], 600, bounds);
      expect(sizes[0]).toBeCloseTo(600 * (400 / 700), 3);
      expect(sizes[1]).toBeCloseTo(600 * (300 / 700), 3);
    });

    it('按 min/max 约束并进行二次补偿', () => {
      const bounds = [
        { min: 250, max: 300 },
        { min: 0, max: Number.POSITIVE_INFINITY },
      ];
      expect(fitSplitSizes(['auto', 'auto'], 600, bounds)).toEqual([300, 300]);
    });
  });

  describe('getSplitDefaultSizes', () => {
    it('读取面板 defaultSize，缺省为 auto', () => {
      expect(getSplitDefaultSizes([{ defaultSize: '30%' }, {}, { defaultSize: 180 }])).toEqual(['30%', 'auto', 180]);
    });
  });

  describe('normalizeSplitSizes', () => {
    it('补齐缺省尺寸为 auto 并截断多余项', () => {
      expect(normalizeSplitSizes(['25%'], 3)).toEqual(['25%', 'auto', 'auto']);
      expect(normalizeSplitSizes(['25%', 'auto', 180], 2)).toEqual(['25%', 'auto']);
    });
  });

  describe('getSplitAvailableSize / getSplitGapTotal', () => {
    it('按面板数量扣除间距并忽略负数间距', () => {
      expect(getSplitGapTotal(3, 10)).toBe(20);
      expect(getSplitAvailableSize(600, 3, 10)).toBe(580);
      expect(getSplitGapTotal(1, 10)).toBe(0);
      expect(getSplitAvailableSize(600, 2, -10)).toBe(600);
    });
  });

  describe('getSplitResizedSizes', () => {
    it('拖拽时受相邻面板 min/max 限制', () => {
      const panels = [{ min: 250, max: 350 }, {}];
      expect(getSplitResizedSizes(0, 200, [300, 300], 600, panels)).toEqual([350, 250]);
      expect(getSplitResizedSizes(0, -200, [300, 300], 600, panels)).toEqual([250, 350]);
    });

    it('考虑 panelSize 继承约束', () => {
      const panels = [{}, {}];
      expect(getSplitResizedSizes(0, 100, [300, 300], 600, panels, { min: 250 })).toEqual([350, 250]);
    });
  });

  describe('isSplitDividerResizable', () => {
    it('相邻面板任一 resizable 为 false 时不可拖拽', () => {
      expect(isSplitDividerResizable({}, {})).toBe(true);
      expect(isSplitDividerResizable({ resizable: true }, {})).toBe(true);
      expect(isSplitDividerResizable({ resizable: false }, {})).toBe(false);
      expect(isSplitDividerResizable({}, { resizable: false })).toBe(false);
    });
  });

  describe('getSplitClientPoint', () => {
    it('读取鼠标和触摸事件的 client 坐标', () => {
      expect(getSplitClientPoint({ clientX: 10, clientY: 20 })).toEqual({ x: 10, y: 20 });
      expect(getSplitClientPoint({ touches: [{ clientX: 30, clientY: 40 }] })).toEqual({ x: 30, y: 40 });
      expect(getSplitClientPoint({ changedTouches: [{ clientX: 50, clientY: 60 }] })).toEqual({ x: 50, y: 60 });
    });
  });

  describe('getSplitDividerCoordinate', () => {
    const rect = { left: 10, top: 20, right: 610, bottom: 420 };

    it('按方向计算分割条在容器中的坐标', () => {
      expect(getSplitDividerCoordinate(rect, [300, 300], 0, false)).toBe(310);
      expect(getSplitDividerCoordinate(rect, [200, 200], 0, true)).toBe(220);
      expect(getSplitDividerCoordinate(rect, [100, 200, 300], 1, false)).toBe(310);
    });

    it('无效容器或索引返回 undefined', () => {
      expect(getSplitDividerCoordinate(null, [300, 300], 0, false)).toBeUndefined();
      expect(getSplitDividerCoordinate(rect, [300, 300], -1, false)).toBeUndefined();
      expect(getSplitDividerCoordinate(rect, [300, 300], 1, false)).toBeUndefined();
    });
  });

  describe('findSplitLinkedDividerIndex', () => {
    const outer = { left: 0, top: 0, right: 600, bottom: 400 };
    const inner = { left: 0, top: 0, right: 600, bottom: 200 };

    it('命中交汇处的正交分割条', () => {
      const target = { vertical: false, rect: inner, sizes: [300, 300], splitSize: 6 };
      expect(findSplitLinkedDividerIndex({ x: 300, y: 200 }, true, 6, target)).toBe(0);
      expect(findSplitLinkedDividerIndex({ x: 300, y: 198 }, true, 6, target)).toBe(0);
    });

    it('远离交汇处或方向相同时不联动', () => {
      const target = { vertical: false, rect: inner, sizes: [300, 300], splitSize: 6 };
      expect(findSplitLinkedDividerIndex({ x: 500, y: 200 }, true, 6, target)).toBeUndefined();
      expect(findSplitLinkedDividerIndex({ x: 300, y: 300 }, true, 6, target)).toBeUndefined();
      expect(findSplitLinkedDividerIndex({ x: 300, y: 200 }, false, 6, target)).toBeUndefined();
      expect(
        findSplitLinkedDividerIndex({ x: 300, y: 200 }, true, 6, { ...target, rect: outer, vertical: true })
      ).toBeUndefined();
    });

    it('跳过不可拖拽的分割条', () => {
      const target = {
        vertical: false,
        rect: inner,
        sizes: [300, 300],
        splitSize: 6,
        isDividerResizable: () => false,
      };
      expect(findSplitLinkedDividerIndex({ x: 300, y: 200 }, true, 6, target)).toBeUndefined();
    });
  });

  describe('createSplitDragController', () => {
    const createElement = (rect, parent = null) => ({
      parent,
      getBoundingClientRect: () => rect,
      contains(other) {
        let node = other;
        while (node) {
          if (node === this) return true;
          node = node.parent;
        }
        return false;
      },
    });

    const createController = (vertical, element, initialSizes) => {
      let sizes = [...initialSizes];
      let previewSizes = [...sizes];
      const state = {
        started: [],
        resized: [],
        ended: [],
        dragging: [],
        highlighted: new Set(),
      };
      const controller = createSplitDragController({
        getElement: () => element,
        getVertical: () => vertical,
        getLazy: () => false,
        getSplitSize: () => 6,
        getSizes: () => sizes,
        getPreviewSizes: () => previewSizes,
        setSizes: (nextSizes) => {
          sizes = nextSizes;
        },
        setPreviewSizes: (nextSizes) => {
          previewSizes = nextSizes;
        },
        getResizedSizes: (index, offset, sourceSizes) =>
          sourceSizes.map((size, i) => {
            if (i === index) return size + offset;
            if (i === index + 1) return size - offset;
            return size;
          }),
        isDividerResizable: () => true,
        onResizeStart: (value) => state.started.push(value),
        onResize: (value) => state.resized.push(value),
        onResizeEnd: (value) => state.ended.push(value),
        onDraggingChange: (value) => state.dragging.push(value),
        setLinkedHighlight: (index, highlighted) => {
          if (highlighted) state.highlighted.add(index);
          else state.highlighted.delete(index);
        },
      });
      return { controller, state, getSizes: () => [...sizes] };
    };

    const mountNestedControllers = () => {
      const outerElement = createElement({ left: 0, top: 0, right: 600, bottom: 400 });
      const innerElement = createElement({ left: 0, top: 0, right: 600, bottom: 200 }, outerElement);
      const outer = createController(true, outerElement, [200, 200]);
      const inner = createController(false, innerElement, [300, 300]);
      const unregisterOuter = registerSplitDragInstance(outer.controller);
      const unregisterInner = registerSplitDragInstance(inner.controller);
      return {
        outer,
        inner,
        cleanup: () => {
          unregisterOuter();
          unregisterInner();
        },
      };
    };

    it('联动拖拽和交汇处高亮同时作用于嵌套分割条', () => {
      const { outer, inner, cleanup } = mountNestedControllers();

      try {
        expect(outer.controller.hover(0, { x: 300, y: 200 })).toBe(true);
        expect([...outer.state.highlighted]).toEqual([0]);
        expect([...inner.state.highlighted]).toEqual([0]);

        expect(outer.controller.start(0, { x: 300, y: 200 })).toBe(true);
        expect(outer.controller.isLinked()).toBe(true);
        expect(outer.state.started).toEqual([[200, 200]]);
        expect(inner.state.started).toEqual([[300, 300]]);
        expect([...outer.state.highlighted]).toEqual([0]);
        expect([...inner.state.highlighted]).toEqual([0]);

        outer.controller.move({ x: 340, y: 230 });
        expect(outer.getSizes()).toEqual([230, 170]);
        expect(inner.getSizes()).toEqual([340, 260]);

        outer.controller.end();
        expect(outer.state.ended).toEqual([[230, 170]]);
        expect(inner.state.ended).toEqual([[340, 260]]);
        expect(outer.controller.isLinked()).toBe(false);
        expect(outer.controller.isDragging()).toBe(false);
        expect(outer.state.dragging).toEqual([0, -1]);
        expect(outer.state.highlighted.size).toBe(0);
        expect(inner.state.highlighted.size).toBe(0);
      } finally {
        cleanup();
      }
    });

    it('远离交汇处时只拖拽当前分割条', () => {
      const { outer, inner, cleanup } = mountNestedControllers();

      try {
        expect(outer.controller.hover(0, { x: 500, y: 200 })).toBe(false);
        expect(outer.controller.start(0, { x: 500, y: 200 })).toBe(true);
        expect(outer.controller.isLinked()).toBe(false);
        expect(inner.state.started).toEqual([]);
        outer.controller.move({ x: 500, y: 230 });
        expect(outer.getSizes()).toEqual([230, 170]);
        expect(inner.getSizes()).toEqual([300, 300]);
        outer.controller.end();
        expect(inner.state.ended).toEqual([]);
      } finally {
        cleanup();
      }
    });

    it('支持键盘方向键调整尺寸', () => {
      const { outer, cleanup } = mountNestedControllers();

      try {
        expect(outer.controller.resizeByKeyboard(0, 'ArrowDown')).toBe(true);
        expect(outer.getSizes()).toEqual([210, 190]);
        expect(outer.controller.resizeByKeyboard(0, 'ArrowRight')).toBe(false);
      } finally {
        cleanup();
      }
    });
  });
});
