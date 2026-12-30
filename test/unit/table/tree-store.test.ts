import { expect, it } from 'vitest';
import TableTreeStore from '../../../js/table/tree-store';

it('Table 按嵌套 rowKey 和 childrenKey 定位行并清除子节点', () => {
  const store = new TableTreeStore();
  const keys = { rowKey: 'meta[0].id', childrenKey: 'data.children' };
  const child = { meta: [{ id: 1 }] };
  const rows = [{ meta: [{ id: 0 }], data: { children: [child], label: 'root' } }];

  store.initialTreeStore(rows, [], keys);
  expect(store.getAllUniqueKeys(rows, keys)).toEqual([0, 1]);
  store.removeChildren(0, rows, keys);
  expect(rows[0].data).toStrictEqual({ children: undefined, label: 'root' });
  expect(store.getAllUniqueKeys(rows, keys)).toEqual([0]);
});

it('Table 清除子节点时允许 childrenKey 的中间字段为 null', () => {
  type Row = { id: number; data: { children?: Row[] } | null };
  const store = new TableTreeStore();
  const keys = { rowKey: 'id', childrenKey: 'data.children' };
  const rows: Row[] = [{ id: 0, data: null }];

  store.initialTreeStore(rows, [], keys);
  store.removeChildren(0, rows, keys);
  expect(rows[0].data).toStrictEqual({ children: undefined });
});
