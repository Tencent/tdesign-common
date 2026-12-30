export { isPromise } from './is';

const { hasOwnProperty } = Object.prototype;

export const hasOwn = <T extends object>(val: T, key: string | symbol | number): key is keyof T =>
  hasOwnProperty.call(val, key);
export const getPropertyValFromObj = <T extends object>(
  val: T,
  key: string | symbol | number
): T[keyof T] | undefined => (hasOwn(val, key) ? val[key] : undefined);

// 保留 general 原有的判断方式，允许类实例。
export const isPlainObject = <T extends object>(val: unknown): val is T =>
  Object.prototype.toString.call(val) === '[object Object]';
