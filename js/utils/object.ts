import { hasOwn } from './general';
import { isNil, isObject } from './is';

type Path = string | number | readonly (string | number)[];

function toPath(obj: unknown, path: Path): readonly (string | number)[] {
  if (Array.isArray(path)) return path;
  if (typeof path !== 'string') return [String(path)];
  // 优先匹配原始键名，只有不存在时才将 a.b、a[0]、a["b.c"] 解析为路径。
  if ((!path.includes('.') && !path.includes('[')) || path in Object(obj)) return [path];
  const keys = path.match(/[^.[\]]+|\[(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\]/g) || [];
  return keys.map((key) => (key[0] === '[' ? key.slice(2, -2).replace(/\\(.)/g, '$1') : key));
}

export function get<T = any>(obj: unknown, path: Path, defaultValue?: T): T | undefined {
  const keys = toPath(obj, path);
  let value: any = obj;
  for (let i = 0; i < keys.length; i++) {
    if (isNil(value)) return defaultValue;
    value = value[keys[i]];
  }
  return !keys.length || value === undefined ? defaultValue : value;
}

export function set<T extends object>(obj: T, path: Path, value: unknown): T {
  if (!isObject(obj)) return obj;
  const keys = toPath(obj, path);
  if (!keys.length || keys.some((key) => key === '__proto__' || key === 'constructor' || key === 'prototype')) {
    return obj;
  }

  let current: Record<string, any> = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!hasOwn(current, key) || !isObject(current[key])) {
      current[key] = /^(0|[1-9]\d*)$/.test(String(keys[i + 1])) ? [] : {};
    }
    current = current[key];
  }
  current[keys[keys.length - 1]] = value;
  return obj;
}
