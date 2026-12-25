const objectToString = Object.prototype.toString;
const toTypeString = (value: unknown): string => objectToString.call(value);

const isObjectLike = (value: unknown): value is object => value != null && typeof value === 'object';

export const isString = (value: unknown): value is string =>
  typeof value === 'string' || (!isArray(value) && isObjectLike(value) && toTypeString(value) === '[object String]');

export const isNumber = (value: unknown): value is number =>
  typeof value === 'number' || (isObjectLike(value) && toTypeString(value) === '[object Number]');

export const isBoolean = (value: unknown): value is boolean =>
  value === true || value === false || (isObjectLike(value) && toTypeString(value) === '[object Boolean]');

export const isFunction = (value: unknown): value is (...args: any[]) => any => typeof value === 'function';

export const { isArray } = Array;

export const isNull = (value: unknown): value is null => value === null;

export const isUndefined = (value: unknown): value is undefined => value === undefined;

export const isNil = (value: unknown): value is null | undefined => value == null;

export const isObject = (value: unknown): value is object =>
  value != null && (typeof value === 'object' || typeof value === 'function');

export const isSymbol = (value: unknown): value is symbol =>
  typeof value === 'symbol' || (isObjectLike(value) && toTypeString(value) === '[object Symbol]');

export const isPlainObject = <T extends object>(value: unknown): value is T => {
  if (!isObjectLike(value) || toTypeString(value) !== '[object Object]') return false;
  const prototype = Object.getPrototypeOf(value);
  if (prototype === null) return true;
  const Ctor = Object.prototype.hasOwnProperty.call(prototype, 'constructor') && (prototype as any).constructor;
  return (
    typeof Ctor === 'function' &&
    Ctor instanceof Ctor &&
    Function.prototype.toString.call(Ctor) === Function.prototype.toString.call(Object)
  );
};

export const isPromise = <T = any>(value: unknown): value is Promise<T> =>
  isObject(value) && isFunction((value as Promise<T>).then) && isFunction((value as Promise<T>).catch);
