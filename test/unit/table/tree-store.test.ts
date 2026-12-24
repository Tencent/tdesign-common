import { beforeEach, describe, expect, it } from 'vitest';
import TableTreeStore from '../../../js/table/tree-store';

const keys = { rowKey: 'id', childrenKey: 'children' };

const createData = () => [
  {
    id: '1',
    children: [
      { id: '1-1', children: [{ id: '1-1-1' }, { id: '1-1-2' }] },
      { id: '1-2', children: [{ id: '1-2-1' }] },
    ],
  },
  { id: '2' },
];

describe('table:tree-store', () => {
  let store: TableTreeStore;
  let dataSource: any[];

  const getIds = () => [...store.treeDataMap.keys()];

  beforeEach(() => {
    store = new TableTreeStore();
    dataSource = createData();
    store.initialTreeStore(dataSource, [], keys);
  });

  describe('remove', () => {
    it('removes all descendants of a collapsed node', () => {
      store.remove('1', dataSource, keys);
      expect(getIds()).toEqual(['2']);
      expect(dataSource.map((t) => t.id)).toEqual(['2']);
    });

    it('removes all descendants of an expanded node and keeps its siblings', () => {
      store.expandTreeNode(['1', '1-1'], dataSource, keys);
      store.remove('1-1', dataSource, keys);
      expect(getIds()).toEqual(['1', '1-2', '1-2-1', '2']);
      expect(dataSource.map((t) => t.id)).toEqual(['1', '1-2', '2']);
      expect(dataSource.map((t) => store.getData(t.id).rowIndex)).toEqual([0, 1, 2]);
    });

    it('allows keys of removed descendants to be used again', () => {
      store.remove('1', dataSource, keys);
      store.appendTo('2', { id: '1-1-1' }, dataSource, keys);
      expect(store.getData('1-1-1').parent.id).toBe('2');
    });

    it('works with lazy loading node', () => {
      dataSource = [{ id: '1', children: true }, { id: '2' }];
      store.initialTreeStore(dataSource, [], keys);
      store.remove('1', dataSource, keys);
      expect(getIds()).toEqual(['2']);
    });
  });

  describe('removeChildren', () => {
    it('removes all descendants and keeps the node itself', () => {
      store.expandTreeNode(['1'], dataSource, keys);
      store.removeChildren('1', dataSource, keys);
      expect(getIds()).toEqual(['1', '2']);
      expect(dataSource).toEqual([{ id: '1' }, { id: '2' }]);
    });

    it('allows the same children to be appended again', () => {
      store.removeChildren('1', dataSource, keys);
      store.appendTo('1', [{ id: '1-1' }], dataSource, keys);
      expect(dataSource.map((t) => t.id)).toEqual(['1', '1-1', '2']);
    });
  });
});
