const toTypeString = (value: unknown): string => Object.prototype.toString.call(value);

export const isString = (value: unknown): value is string =>
  typeof value === 'string' || (typeof value === 'object' && toTypeString(value) === '[object String]');

export const isNumber = (value: unknown): value is number =>
  typeof value === 'number' || (typeof value === 'object' && toTypeString(value) === '[object Number]');

export const isBoolean = (value: unknown): value is boolean =>
  typeof value === 'boolean' || (typeof value === 'object' && toTypeString(value) === '[object Boolean]');

export const isFunction = (value: unknown): value is (...args: any[]) => any => typeof value === 'function';

export const { isArray } = Array;

export const isNull = (value: unknown): value is null => value === null;

export const isUndefined = (value: unknown): value is undefined => value === undefined;

export const isNil = (value: unknown): value is null | undefined => value === null || value === undefined;

export const isObject = (value: unknown): value is object =>
  value !== null && (typeof value === 'object' || isFunction(value));

export const isPlainObject = <T extends object>(value: unknown): value is T => {
  if (toTypeString(value) !== '[object Object]') return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
};

export const isPromise = <T = any>(value: unknown): value is Promise<T> =>
  isObject(value) && isFunction((value as Promise<T>).then) && isFunction((value as Promise<T>).catch);
