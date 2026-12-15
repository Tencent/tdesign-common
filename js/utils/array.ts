import { toInteger } from './object';

/**
 * 类数组切片，支持字符串等类数组对象。
 */
/* eslint-disable no-bitwise */
function baseSlice(array: any, start: number, end: number): any[] {
  const { length } = array;
  let from = start;
  let to = end;
  if (from < 0) from = -from > length ? 0 : length + from;
  to = to > length ? length : to;
  if (to < 0) to += length;
  const size = from > to ? 0 : (to - from) >>> 0;
  from >>>= 0;

  const result = new Array(size);
  for (let index = 0; index < size; index += 1) {
    result[index] = array[index + from];
  }
  return result;
}
/* eslint-enable no-bitwise */

export function chunk<T>(items: readonly T[], size = 1): T[][] {
  const normalized = size === undefined ? 1 : Math.max(toInteger(size), 0);
  const length = items == null ? 0 : (items as any).length;
  if (!length || normalized < 1) return [];
  const result: T[][] = [];
  let index = 0;
  while (index < length) {
    result.push(baseSlice(items, index, (index += normalized)));
  }
  return result;
}

export function difference<T>(items: readonly T[], values: readonly T[]): T[] {
  // 字符串/函数不算类数组对象
  if (items == null || typeof items !== 'object' || typeof (items as any).length !== 'number') return [];
  const excluded: any[] = values == null ? [] : Array.prototype.slice.call(values);
  const result: T[] = [];
  for (let i = 0; i < (items as any).length; i++) {
    const item = items[i];
    let found = false;
    for (let j = excluded.length - 1; j >= 0; j--) {
      if (excluded[j] === item || (Number.isNaN(excluded[j]) && Number.isNaN(item))) {
        found = true;
        break;
      }
    }
    if (!found) result.push(item);
  }
  return result;
}
