import { beforeEach, describe, expect, it } from 'vitest';
import TableTreeStore from '../../../js/table/tree-store';

const keys = { rowKey: 'id', childrenKey: 'children' };

describe('table:tree-store add rows', () => {
  let store: TableTreeStore;
  let dataSource: any[];

  const toggle = (id: string) => {
    const { row, rowIndex } = store.getData(id);
    store.toggleExpandData({ row, rowIndex }, dataSource, keys);
  };
  const getRows = () => dataSource.map((row) => row.id);
  const expectRowIndexes = () => {
    dataSource.forEach((row, index) => expect(store.getData(row.id).rowIndex).toBe(index));
  };

  beforeEach(() => {
    dataSource = [{ id: '1' }, { id: '2', children: [{ id: '2-1' }, { id: '2-2' }] }, { id: '3' }];
    store = new TableTreeStore();
    store.initialTreeStore(dataSource, [], keys);
  });

  it('appendTo a hidden row only shows the new rows after expanding', () => {
    store.appendTo('2-1', [{ id: '2-1-1' }, { id: '2-1-2' }], dataSource, keys);
    expect(getRows()).toEqual(['1', '2', '3']);
    expect(store.getData('2-1-1').rowIndex).toBe(-1);

    toggle('2');
    expect(getRows()).toEqual(['1', '2', '2-1', '2-2', '3']);
    toggle('2-1');
    expect(getRows()).toEqual(['1', '2', '2-1', '2-1-1', '2-1-2', '2-2', '3']);
    expectRowIndexes();
  });

  it.each([
    ['insertBefore', ['1', '2', '2-1', 'new', '2-2', '3']],
    ['insertAfter', ['1', '2', '2-1', '2-2', 'new', '3']],
  ] as const)('%s a hidden row only shows the new row after expanding', (method, expected) => {
    store[method]('2-2', { id: 'new' }, dataSource, keys);
    expect(getRows()).toEqual(['1', '2', '3']);
    expect(store.getData('new').rowIndex).toBe(-1);

    toggle('2');
    expect(getRows()).toEqual(expected);
    expectRowIndexes();
  });

  it('appendTo skips duplicated rows at any position', () => {
    store.appendTo('3', [{ id: '1' }, { id: '3-1' }, { id: '2' }, { id: '3-2' }], dataSource, keys);
    expect(getRows()).toEqual(['1', '2', '3', '3-1', '3-2']);
    expectRowIndexes();
  });
});
