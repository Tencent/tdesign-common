export interface FilterForwardedAttrsOptions {
  /** 禁用时过滤透传的点击类事件属性（onClick / onClickCapture 等） */
  disabled?: boolean;
  /** 跳过 class，交由调用方显式与组件自身 class 合并 */
  omitClass?: boolean;
  /** 跳过 className，交由调用方显式与组件自身 className 合并 */
  omitClassName?: boolean;
}

export function filterForwardedAttrs<T extends object>(
  attrs: T,
  options: FilterForwardedAttrsOptions = {}
): Partial<T> {
  const { disabled = false, omitClass = false, omitClassName = false } = options;
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (omitClass && key === 'class') continue;
    if (omitClassName && key === 'className') continue;
    if (disabled && key.startsWith('onClick')) continue;
    rest[key] = value;
  }
  return rest as Partial<T>;
}
