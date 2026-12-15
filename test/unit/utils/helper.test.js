import { describe, it, expect } from 'vitest';
import { hasStyleUnit, formatStyleUnit, pxCompat, omit, pick, uniqueId } from '../../../js/utils/helper';

describe('helper utils', () => {
  describe('hasStyleUnit', () => {
    it('应该返回 true 当值包含 px 单位', () => {
      expect(hasStyleUnit('10px')).toBe(true);
      expect(hasStyleUnit('0px')).toBe(true);
      expect(hasStyleUnit('100px')).toBe(true);
    });

    it('应该返回 true 当值包含 rpx 单位', () => {
      expect(hasStyleUnit('10rpx')).toBe(true);
      expect(hasStyleUnit('20rpx')).toBe(true);
    });

    it('应该返回 true 当值包含 em 单位', () => {
      expect(hasStyleUnit('1em')).toBe(true);
      expect(hasStyleUnit('2.5em')).toBe(true);
    });

    it('应该返回 true 当值包含 rem 单位', () => {
      expect(hasStyleUnit('1rem')).toBe(true);
      expect(hasStyleUnit('1.5rem')).toBe(true);
    });

    it('应该返回 true 当值包含 % 单位', () => {
      expect(hasStyleUnit('50%')).toBe(true);
      expect(hasStyleUnit('100%')).toBe(true);
    });

    it('应该返回 true 当值包含 vh 单位', () => {
      expect(hasStyleUnit('100vh')).toBe(true);
      expect(hasStyleUnit('50vh')).toBe(true);
    });

    it('应该返回 true 当值包含 vw 单位', () => {
      expect(hasStyleUnit('100vw')).toBe(true);
      expect(hasStyleUnit('75vw')).toBe(true);
    });

    it('应该返回 false 当值不包含任何单位', () => {
      expect(hasStyleUnit('10')).toBe(false);
      expect(hasStyleUnit('0')).toBe(false);
      expect(hasStyleUnit('abc')).toBe(false);
      expect(hasStyleUnit('')).toBe(false);
    });

    it('应该返回 false 当值包含无效单位', () => {
      expect(hasStyleUnit('10pt')).toBe(false);
      expect(hasStyleUnit('20cm')).toBe(false);
      expect(hasStyleUnit('30mm')).toBe(false);
    });
  });

  describe('formatStyleUnit', () => {
    it('应该保持原值当已经包含单位', () => {
      expect(formatStyleUnit('10px')).toBe('10px');
      expect(formatStyleUnit('20rpx')).toBe('20rpx');
      expect(formatStyleUnit('1em')).toBe('1em');
      expect(formatStyleUnit('2rem')).toBe('2rem');
      expect(formatStyleUnit('50%')).toBe('50%');
      expect(formatStyleUnit('100vh')).toBe('100vh');
      expect(formatStyleUnit('75vw')).toBe('75vw');
    });

    it('应该添加默认 px 单位当传入数字', () => {
      expect(formatStyleUnit(10)).toBe('10px');
      expect(formatStyleUnit(0)).toBe('0px');
      expect(formatStyleUnit(100)).toBe('100px');
      expect(formatStyleUnit(-5)).toBe('-5px');
    });

    it('应该添加默认 px 单位当传入数字字符串', () => {
      expect(formatStyleUnit('10')).toBe('10px');
      expect(formatStyleUnit('0')).toBe('0px');
      expect(formatStyleUnit('100')).toBe('100px');
      expect(formatStyleUnit('-5')).toBe('-5px');
      expect(formatStyleUnit('3.14')).toBe('3.14px');
    });

    it('应该添加指定单位', () => {
      expect(formatStyleUnit(10, 'em')).toBe('10em');
      expect(formatStyleUnit(20, 'rem')).toBe('20rem');
      expect(formatStyleUnit(50, '%')).toBe('50%');
      expect(formatStyleUnit(100, 'vh')).toBe('100vh');
    });

    it('应该保持原值当传入包含单位的字符串', () => {
      expect(formatStyleUnit('10px')).toBe('10px');
      expect(formatStyleUnit('20rpx')).toBe('20rpx');
      expect(formatStyleUnit('1.5em')).toBe('1.5em');
      expect(formatStyleUnit('2.3rem')).toBe('2.3rem');
    });

    it('应该正确处理边界值', () => {
      expect(formatStyleUnit('')).toBe('px');
      expect(formatStyleUnit(0)).toBe('0px');
      expect(formatStyleUnit(NaN)).toBe('NaNpx');
    });
  });

  describe('pxCompat', () => {
    it('应该保持原值当已经包含单位', () => {
      expect(pxCompat('10px')).toBe('10px');
      expect(pxCompat('20rpx')).toBe('20rpx');
      expect(pxCompat('1em')).toBe('1em');
      expect(pxCompat('2rem')).toBe('2rem');
      expect(pxCompat('50%')).toBe('50%');
      expect(pxCompat('100vh')).toBe('100vh');
      expect(pxCompat('75vw')).toBe('75vw');
    });

    it('应该添加 px 单位当传入数字', () => {
      expect(pxCompat(10)).toBe('10px');
      expect(pxCompat(0)).toBe('0px');
      expect(pxCompat(100)).toBe('100px');
      expect(pxCompat(-5)).toBe('-5px');
    });

    it('应该添加 px 单位当传入数字字符串', () => {
      expect(pxCompat('10')).toBe('10');
      expect(pxCompat('0')).toBe('0');
      expect(pxCompat('100')).toBe('100');
      expect(pxCompat('-5')).toBe('-5');
    });

    it('应该保持原值当传入包含单位的字符串', () => {
      expect(pxCompat('10px')).toBe('10px');
      expect(pxCompat('20rpx')).toBe('20rpx');
      expect(pxCompat('1.5em')).toBe('1.5em');
      expect(pxCompat('2.3rem')).toBe('2.3rem');
    });
  });

  describe('omit', () => {
    it('保留自有及继承的可枚举 Symbol 属性', () => {
      const own = Symbol('own');
      const inherited = Symbol('inherited');
      const hidden = Symbol('hidden');
      const source = Object.create({ [inherited]: 1 });
      source[own] = 2;
      source.label = 'root';
      Object.defineProperty(source, hidden, { value: 3 });

      expect(omit(source, ['label'])).toStrictEqual({ [own]: 2, [inherited]: 1 });
      expect(omit(source, [own])).toStrictEqual({ label: 'root', [inherited]: 1 });
    });
  });

  describe('pick', () => {
    it('只挑选存在且安全的字段', () => {
      const source = { a: 1, b: undefined, c: 3 };
      expect(pick(source, ['a', 'b', 'd'])).toEqual({ a: 1, b: undefined });
      expect(pick(source, ['__proto__'])).toEqual({});
    });
  });

  describe('uniqueId', () => {
    it('自增且携带前缀', () => {
      const a = uniqueId('t');
      const b = uniqueId('t');
      expect(a).toMatch(/^t\d+$/);
      expect(b).toMatch(/^t\d+$/);
      expect(Number(b.slice(1))).toBe(Number(a.slice(1)) + 1);
    });
  });
});
