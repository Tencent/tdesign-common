import { expect, it } from 'vitest';
import { chunk, difference } from '../../../js/utils/array';

it('chunk 保留不足一组的剩余项，分组大小小于 1 时返回空数组', () => {
  const days = [1, 2, 3, 4, 5, 6, 7, 8];
  expect(chunk(days, 7)).toEqual([[1, 2, 3, 4, 5, 6, 7], [8]]);
  expect(chunk(days, 0)).toEqual([]);
  expect(chunk(days, 0.5)).toEqual([]);
});

it('difference 区分不同类型的节点值，保留顺序及重复项', () => {
  expect(difference([1n, 1, '1', 1n, NaN], [1, NaN])).toEqual([1n, '1', 1n]);
});
