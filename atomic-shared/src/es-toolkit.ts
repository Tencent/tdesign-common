/**
 * Re-exports selected utilities from `es-toolkit`.
 *
 * Consumers import from `@tdesign/atomic-shared` instead of
 * installing `es-toolkit` directly.
 */
export {
  isEqual,
  isString,
  isNumber,
  isFunction,
  isBoolean,
  isNull,
  isUndefined,
  isNil,
  camelCase,
  pascalCase,
  lowerFirst,
  upperFirst,
  uniq,
  last,
  initial,
  sumBy,
  merge,
  mergeWith,
  cloneDeep,
} from 'es-toolkit';
export { isObject, isArray, clamp } from 'es-toolkit/compat';
