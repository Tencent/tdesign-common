import { describe, expect, it } from 'vitest';
import { get, set } from '../../../js/utils/object';

describe('get / set', () => {
  it('优先读写带点的原始键名，路径数组可明确指定嵌套字段', () => {
    const row = { 'meta.id': 0, meta: { id: 1 } };
    expect(get(row, 'meta.id', -1)).toBe(0);
    expect(get(row, ['meta', 'id'])).toBe(1);
    set(row, 'meta.id', 2);
    expect(row).toEqual({ 'meta.id': 2, meta: { id: 1 } });
  });

  it('仅在字段缺失或值为 undefined 时使用默认值', () => {
    const row = { cells: [{ value: null }, { value: false }] };
    expect(get(row, 'cells[0].value', 'empty')).toBeNull();
    expect(get(row, 'cells[1].value', 'empty')).toBe(false);
    expect(get(row, 'cells[2].value', 'empty')).toBe('empty');
  });

  it('按下标创建数组并保留引号中的点号', () => {
    const row = {};
    expect(set(row, 'data[0]["item.id"]', 1)).toBe(row);
    expect(row).toEqual({ data: [{ 'item.id': 1 }] });
    expect(get(row, "data[0]['item.id']")).toBe(1);
  });

  it('不会沿原型链写入字段', () => {
    const parent = { data: { value: 1 } };
    const child = Object.create(parent);
    set(child, 'data.value', 2);
    set(child, '__proto__.data.value', 3);
    expect(parent.data.value).toBe(1);
    expect(child.data.value).toBe(2);
  });
});
