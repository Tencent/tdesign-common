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

  describe('add nodes with descendants', () => {
    const getLevels = () => dataSource.map((t) => [t.id, store.getData(t.id).level]);

    it('appendTo works with a removed node', () => {
      const node = dataSource[0].children[0];
      store.expandTreeNode(['1'], dataSource, keys);
      store.remove('1-1', dataSource, keys);
      store.appendTo('2', node, dataSource, keys);
      expect(store.getData('1-1-1').path.map((t) => t.id)).toEqual(['2', '1-1', '1-1-1']);

      dataSource = store.expandAll(store.getTreeNode(dataSource, keys), keys);
      expect(getLevels()).toEqual([
        ['1', 0],
        ['1-2', 1],
        ['1-2-1', 2],
        ['2', 0],
        ['1-1', 1],
        ['1-1-1', 2],
        ['1-1-2', 2],
      ]);
    });

    it('appendToRoot works with a removed node', () => {
      const node = dataSource[0];
      store.remove('1', dataSource, keys);
      dataSource = store.appendToRoot(node, dataSource, keys);
      store.expandTreeNode(['1', '1-1'], dataSource, keys);
      expect(getLevels()).toEqual([
        ['2', 0],
        ['1', 0],
        ['1-1', 1],
        ['1-1-1', 2],
        ['1-1-2', 2],
        ['1-2', 1],
      ]);
    });

    it('insertBefore and insertAfter work with updateDisabledState', () => {
      store.insertBefore('1', { id: 'a', children: [{ id: 'a-1' }] }, dataSource, keys);
      store.insertAfter('2', { id: 'b', children: [{ id: 'b-1' }] }, dataSource, keys);
      const column = { colKey: 'row-select', disabled: ({ row }: any) => row.id === 'b-1' };
      store.updateDisabledState(dataSource, column, keys);
      expect(store.getData('a-1').disabled).toBe(false);
      expect(store.getData('b-1').disabled).toBe(true);
    });

    it('does not override existing nodes', () => {
      store.insertAfter('2', { id: 'group', children: [dataSource[1]] }, dataSource, keys);
      store.remove('2', dataSource, keys);
      expect(dataSource.map((t) => t.id)).toEqual(['1', 'group']);
    });

    it('node moved into a new parent works after the original one is removed', () => {
      store.insertAfter('2', { id: 'group', children: [dataSource[0]] }, dataSource, keys);
      store.remove('1', dataSource, keys);
      expect(store.foldAll(dataSource, keys).map((t) => t.id)).toEqual(['2', 'group']);

      store.expandTreeNode(['group', '1', '1-1'], dataSource, keys);
      expect(getLevels()).toEqual([
        ['2', 0],
        ['group', 0],
        ['1', 1],
        ['1-1', 2],
        ['1-1-1', 3],
        ['1-1-2', 3],
        ['1-2', 2],
      ]);
      expect(store.getExpandedChildrenKeys([dataSource[1]], keys)).toEqual(['group', '1', '1-1']);

      store.foldTreeNode(['group'], dataSource, keys);
      expect(dataSource.map((t) => t.id)).toEqual(['2', 'group']);
    });

    it('expandAll works with children replaced by updateData', () => {
      const node = { id: '2', children: [{ id: '2-1', children: [{ id: '2-1-1' }] }] };
      dataSource[store.updateData('2', node, dataSource, keys)] = node;
      dataSource = store.expandAll(store.getTreeNode(dataSource, keys), keys);
      expect(getLevels().slice(-3)).toEqual([
        ['2', 0],
        ['2-1', 1],
        ['2-1-1', 2],
      ]);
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
