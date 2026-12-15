import { hasOwn } from './general';
import { isArray, isSymbol } from './is';

type Path = string | number | boolean | symbol | readonly (string | number)[] | null | undefined;

const INFINITY = 1 / 0;

/**
 * 非字符串 key 转成字符串，保留 -0 的符号。
 */
function toKey(value: unknown): string | symbol {
  if (typeof value === 'string' || isSymbol(value)) return value as string | symbol;
  const result = `${value}`;
  return result === '0' && 1 / (value as number) === -INFINITY ? '-0' : result;
}

/**
 * 转成整数，用于 size 等参数。
 */
export function toInteger(value: unknown): number {
  if (!value) return value === 0 ? (value as number) : 0;
  const num = Number(value);
  if (num === INFINITY || num === -INFINITY) {
    return (num < 0 ? -1 : 1) * Number.MAX_VALUE;
  }
  if (Number.isNaN(num)) return 0;
  const remainder = num % 1;
  return remainder ? num - remainder : num;
}

const reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
const reIsPlainProp = /^\w*$/;

function isKey(value: Path, object: unknown): boolean {
  if (isArray(value)) return false;
  const type = typeof value;
  if (type === 'number' || type === 'symbol' || type === 'boolean' || value == null) return true;
  if (isSymbol(value)) return true;
  return (
    reIsPlainProp.test(value as string) ||
    !reIsDeepProp.test(value as string) ||
    (object != null && (value as string) in Object(object))
  );
}

const rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
const reEscapeChar = /\\(\\)?/g;

/**
 * 字符串路径转数组，包含 `a..b`、开头点号等边界行为。
 */
export function stringToPath(path: string): string[] {
  const result: string[] = [];
  if (path.charCodeAt(0) === 46 /* . */) result.push('');
  path.replace(rePropName, (match: string, number: string, quote: string, subString: string) => {
    result.push(quote ? subString.replace(reEscapeChar, '$1') : number || match);
    return match;
  });
  return result;
}

export function castPath(path: Path, object: unknown): (string | number)[] {
  if (isArray(path)) return path as (string | number)[];
  return isKey(path, object) ? [path as string | number] : (stringToPath(String(path)) as (string | number)[]);
}

function baseGet(object: any, path: Path): any {
  const keys = castPath(path, object);
  let index = 0;
  let value = object;
  while (value != null && index < keys.length) {
    value = value[toKey(keys[index]) as keyof typeof value];
    index += 1;
  }
  return index && index === keys.length ? value : undefined;
}

export function get<T = any>(obj: unknown, path: Path, defaultValue?: T): T | undefined {
  const result = obj == null ? undefined : baseGet(obj, path);
  return result === undefined ? defaultValue : result;
}

const MAX_SAFE_INTEGER = 9007199254740991;
const reIsUint = /^(?:0|[1-9]\d*)$/;

function isIndex(value: unknown): boolean {
  const type = typeof value;
  return (
    (type === 'number' || (type !== 'symbol' && reIsUint.test(value as string))) &&
    (value as number) > -1 &&
    (value as number) % 1 === 0 &&
    (value as number) < MAX_SAFE_INTEGER
  );
}

/* eslint-disable no-param-reassign */
function assignValue(object: any, key: PropertyKey, value: unknown) {
  const objValue = object[key];
  const isSame = objValue === value || (Number.isNaN(objValue) && Number.isNaN(value));
  if (!(hasOwn(object, key as any) && isSame) || (value === undefined && !(key in object))) {
    if (key === '__proto__') {
      Object.defineProperty(object, key, { configurable: true, enumerable: true, value, writable: true });
    } else {
      object[key] = value;
    }
  }
}
/* eslint-enable no-param-reassign */

export function set<T extends object>(obj: T, path: Path, value: unknown): T {
  if (obj == null || (typeof obj !== 'object' && typeof obj !== 'function')) return obj;
  const keys = castPath(path, obj);
  let nested: any = obj;
  for (let index = 0; index < keys.length; index++) {
    const key = toKey(keys[index]) as string;
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return obj;
    if (index === keys.length - 1) {
      assignValue(nested, key, value);
    } else {
      const objValue = nested[key];
      let nextValue = objValue;
      if (typeof objValue !== 'object' && typeof objValue !== 'function') {
        nextValue = isIndex(keys[index + 1]) ? [] : {};
      }
      assignValue(nested, key, nextValue);
      nested = nested[key];
    }
  }
  return obj;
}
