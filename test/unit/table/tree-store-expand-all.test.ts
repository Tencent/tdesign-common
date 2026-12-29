import { describe, expect, it } from 'vitest';
import TableTreeStore from '../../../js/table/tree-store';

const keys = { rowKey: 'id', childrenKey: 'children' };

describe('table:tree-store expandAll', () => {
  it('keeps the row states up to date after a row was folded', () => {
    const level3 = { id: '1-1-1', children: [{ id: '1-1-1-1', children: [{ id: '1-1-1-1-1' }] }] };
    let dataSource: any[] = [{ id: '1', children: [{ id: '1-1', children: [level3] }, { id: '1-2' }] }, { id: '2' }];
    const store = new TableTreeStore();
    store.initialTreeStore(dataSource, [], keys);
    const toggle = (id: string) => {
      const { row, rowIndex } = store.getData(id);
      store.toggleExpandData({ row, rowIndex }, dataSource, keys);
    };

    dataSource = store.expandAll(dataSource, keys);
    toggle('1');
    dataSource = store.expandAll(store.foldAll(dataSource, keys), keys);
    expect(dataSource.map((row) => row.id)).toEqual(['1', '1-1', '1-1-1', '1-1-1-1', '1-1-1-1-1', '1-2', '2']);
    dataSource.forEach((row, index) => expect(store.getData(row.id).rowIndex).toBe(index));
    expect(store.getData('1-1').expandChildrenLength).toBe(3);

    toggle('1-1');
    expect(dataSource.map((row) => row.id)).toEqual(['1', '1-1', '1-2', '2']);
  });
});
