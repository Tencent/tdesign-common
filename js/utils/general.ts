export { isPlainObject, isPromise } from './is';

const { hasOwnProperty } = Object.prototype;

export const hasOwn = <T extends object>(val: T, key: string | symbol | number): key is keyof T =>
  hasOwnProperty.call(val, key);
export const getPropertyValFromObj = <T extends object>(
  val: T,
  key: string | symbol | number
): T[keyof T] | undefined => (hasOwn(val, key) ? val[key] : undefined);
