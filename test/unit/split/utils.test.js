import { describe, it, expect } from 'vitest';
import {
  fitSplitSizes,
  getSplitAvailableSize,
  getSplitDefaultSizes,
  getSplitGapTotal,
  getSplitPanelBounds,
  getSplitResizedSizes,
  isSplitDividerResizable,
  normalizeSplitSizes,
  parseSplitSize,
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
});
