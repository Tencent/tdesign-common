/* eslint-disable camelcase */
import { describe, expect, it } from 'vitest';
import {
  defaultConfig,
  mergeGlobalConfig,
  parseGlobalConfig,
  resolveConfigEntry,
  t,
  type GlobalConfigProvider,
} from './components/config-provider';
import { clamp, cloneDeep, initial, isArray, isObject, last, sumBy } from './es-toolkit';
import { defaultGlobalConfig, en_US, zh_CN } from './locale';

describe('parseGlobalConfig', () => {
  it('returns empty config and unknownKeys for non-object input', () => {
    const result = parseGlobalConfig('not-an-object');
    expect(result.config).toEqual({});
    expect(result.unknownKeys).toEqual([]);
    expect(parseGlobalConfig(null).config).toEqual({});
    expect(parseGlobalConfig(['pagination']).config).toEqual({});
  });

  it('keeps known object entries and reports unknown or non-object entries', () => {
    const result = parseGlobalConfig({
      pagination: { pageSize: 20 },
      table: 'invalid',
      unknownEntry: { foo: 1 },
      dialog: undefined,
    });
    expect(result.config.pagination).toEqual({ pageSize: 20 });
    expect(result.config.table).toBeUndefined();
    expect(result.unknownKeys).toEqual(['table', 'unknownEntry']);
  });
});

describe('mergeGlobalConfig', () => {
  it('deep merges nested objects and inherits parent fields', () => {
    const merged = mergeGlobalConfig(defaultGlobalConfig, {
      pagination: { pageSize: 50 },
      table: { loadingText: '加载中' },
    });
    expect(merged.pagination?.pageSize).toBe(50);
    expect(merged.pagination?.itemsPerPage).toBe('{size} 条/页');
    expect(merged.table?.loadingText).toBe('加载中');
    expect(merged.table?.empty).toBe('暂无数据');
    expect(merged.dialog?.closeOnOverlayClick).toBe(true);
  });

  it('replaces arrays instead of concatenating them', () => {
    const merged = mergeGlobalConfig(defaultGlobalConfig, {
      datePicker: { months: ['一', '二'] },
    });
    expect(merged.datePicker?.months).toEqual(['一', '二']);
    expect(merged.datePicker?.locale).toBe('zh-CN');
  });

  it('does not mutate the parent config', () => {
    const parent: GlobalConfigProvider = cloneDeep(defaultGlobalConfig);
    const snapshot = cloneDeep(parent);
    const merged = mergeGlobalConfig(parent, { pagination: { pageSize: 99 } });
    expect(parent).toEqual(snapshot);
    expect(merged.pagination?.pageSize).toBe(99);
  });
});

describe('t interpolation', () => {
  it('replaces placeholders and tolerates missing params', () => {
    expect(t('共 {count} 条数据', { count: 10 })).toBe('共 10 条数据');
    expect(t('跳至 {page} / {pages} 页', { page: 1, pages: 5 })).toBe('跳至 1 / 5 页');
    expect(t('共 {count} 条数据')).toBe('共  条数据');
    expect(t('no placeholder')).toBe('no placeholder');
  });
});

describe('defaults and locale', () => {
  it('exposes behavior defaults', () => {
    expect(defaultConfig.pagination?.pageSize).toBe(10);
    expect(defaultConfig.table?.size).toBe('medium');
    expect(defaultConfig.message?.duration).toBe(3000);
    expect(defaultConfig.notification?.placement).toBe('top-right');
  });

  it('ships Chinese default copy in defaultGlobalConfig', () => {
    expect(defaultGlobalConfig.pagination?.itemsPerPage).toBe('{size} 条/页');
    expect(defaultGlobalConfig.table?.empty).toBe('暂无数据');
    expect(defaultGlobalConfig.dialog?.confirm).toBe('确认');
    expect(defaultGlobalConfig.empty?.titleText?.maintenance).toBe('建设中');
    expect(defaultGlobalConfig.upload?.progress?.uploadingText).toBe('上传中');
  });

  it('provides English copy and resolveConfigEntry fallback', () => {
    expect(en_US.pagination?.itemsPerPage).toBe('{size} / page');
    expect(zh_CN.table?.empty).toBe('暂无数据');
    expect(resolveConfigEntry({}, 'select')).toEqual({});
  });
});

describe('es-toolkit re-exports', () => {
  it('forwards the shared utilities', () => {
    expect(clamp(20, 0, 10)).toBe(10);
    expect(last([1, 2, 3])).toBe(3);
    expect(initial([1, 2, 3])).toEqual([1, 2]);
    expect(sumBy([{ n: 1 }, { n: 2 }], (item) => item.n)).toBe(3);
    expect(isObject({})).toBe(true);
    expect(isArray([])).toBe(true);
  });
});
