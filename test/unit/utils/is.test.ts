import { describe, expect, it } from 'vitest';
import { isPlainObject as isGeneralPlainObject } from '../../../js/utils/general';
import { isNil, isNumber, isObject, isPlainObject, isPromise } from '../../../js/utils/is';

describe('类型判断', () => {
  it('区分空值与合法的节点值', () => {
    expect([null, undefined, 0, 0n, '', false].filter(isNil)).toEqual([null, undefined]);
    expect([0, 0n, '0', NaN, Infinity].filter(isNumber)).toEqual([0, NaN, Infinity]);
  });

  it('区分普通对象与函数、数组和类实例', () => {
    class Row {}
    const objects = [{}, Object.create(null), () => {}, [], new Row()];
    expect(objects.every(isObject)).toBe(true);
    expect(objects.filter(isPlainObject)).toEqual([{}, Object.create(null)]);
    expect(objects.filter(isGeneralPlainObject)).toEqual([{}, Object.create(null), objects[4]]);
  });

  it('Promise 需要同时提供 then 和 catch 方法', () => {
    expect(isPromise(Promise.resolve())).toBe(true);
    expect(isPromise({ then: () => {} })).toBe(false);
    expect(isPromise(null)).toBe(false);
  });
});
