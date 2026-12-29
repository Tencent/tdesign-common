import { describe, expect, it } from 'vitest';
import { getSkeletonItemStyle, parseSkeletonCols, skeletonConstMap } from './skeleton';

describe('getSkeletonItemStyle', () => {
  it('maps size to both width and height', () => {
    expect(getSkeletonItemStyle({ size: '56px' })).toEqual({ width: '56px', height: '56px' });
  });

  it('keeps only present and non-null style keys', () => {
    expect(
      getSkeletonItemStyle({
        width: '100%',
        height: '30px',
        marginRight: '8px',
        backgroundColor: '#eee',
        type: 'rect',
        content: 'text',
        margin: undefined,
      })
    ).toEqual({ width: '100%', height: '30px', marginRight: '8px', backgroundColor: '#eee' });
    expect(getSkeletonItemStyle({ type: 'circle' })).toEqual({});
  });
});

describe('parseSkeletonCols', () => {
  it('expands a number into N default text columns', () => {
    const cols = parseSkeletonCols(3);
    expect(cols).toHaveLength(3);
    expect(cols).toEqual([{ type: 'text' }, { type: 'text' }, { type: 'text' }]);
  });

  it('adds default type to a single object column', () => {
    expect(parseSkeletonCols({ width: '70%' })).toEqual([{ type: 'text', width: '70%' }]);
    expect(parseSkeletonCols({ type: 'circle', size: '56px' })).toEqual([{ type: 'circle', size: '56px' }]);
  });

  it('normalizes arrays item by item', () => {
    const cols = parseSkeletonCols([1, { width: '70%' }, { type: 'rect', height: '30px' }]);
    expect(cols).toEqual([{ type: 'text' }, { type: 'text', width: '70%' }, { type: 'rect', height: '30px' }]);
  });
});

describe('skeletonConstMap.themeMap', () => {
  it('contains all six themes', () => {
    expect(Object.keys(skeletonConstMap.themeMap).sort()).toEqual([
      'article',
      'avatar',
      'avatar-text',
      'paragraph',
      'tab',
      'text',
    ]);
  });

  it('keeps expected array shapes for themes', () => {
    expect(skeletonConstMap.themeMap.text).toEqual([1]);
    expect(skeletonConstMap.themeMap.avatar).toEqual([{ type: 'circle', size: '56px' }]);
    expect(skeletonConstMap.themeMap.paragraph).toEqual([1, 1, { width: '70%' }]);
    expect(skeletonConstMap.themeMap['avatar-text']).toEqual([[{ type: 'circle' }, { type: 'text', height: '32px' }]]);
    expect(skeletonConstMap.themeMap.tab).toHaveLength(2);
    expect(skeletonConstMap.themeMap.article).toHaveLength(6);
    expect(skeletonConstMap.themeMap.article[0]).toEqual({
      type: 'rect',
      height: '30px',
      width: '100%',
    });
    expect(skeletonConstMap.themeMap.article[2]).toHaveLength(3);
  });
});
