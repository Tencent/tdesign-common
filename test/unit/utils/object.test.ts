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

  it('set 复用继承的对象，拒绝 __proto__ 路径写入', () => {
    const parent = { data: { value: 1 } };
    const child = Object.create(parent);
    set(child, 'data.value', 2);
    expect(parent.data.value).toBe(2);
    expect(child.data.value).toBe(2);

    const child2 = Object.create(parent);
    set(child2, '__proto__.data.value', 3);
    expect(parent.data.value).toBe(2);
  });

  it('get 可读取原型链上的属性', () => {
    const row = {};
    expect(get(row, 'constructor')).toBe(Object);
    expect(get(row, 'toString')).toBe(Object.prototype.toString);
    expect(get(row, '__proto__')).toBe(Object.prototype);
    expect(get(row, 'constructor', 'fallback')).toBe(Object);
  });

  it('类实例上的自有字段可以正常读取', () => {
    class Node {
      data = { label: 'a' };
    }
    const node = new Node();
    expect(get(node, 'data.label')).toBe('a');
    expect(get(node, 'data.label', 'fallback')).toBe('a');
  });
});
