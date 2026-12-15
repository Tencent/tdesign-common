/**
 * xs: 2px (radius - delta * 2)
 * sm: 4px (radius - delta)
 * default: 3px (legacy component radius)
 * md: 6px (radius)
 * lg: 8px (radius + delta)
 * xl: 12px (radius + delta * 2)
 * 2xl: 16px (radius + delta * 5)
 * 3xl: 24px (radius + delta * 9)
 * 4xl: 32px (radius + delta * 13)
 */
export const borderRadius: Record<string, string> = {
  xs: 'var(--td-radius-xs, calc(var(--td-radius) - var(--td-radius-delta) * 2))' /** 2px */,
  sm: 'var(--td-radius-sm, calc(var(--td-radius) - var(--td-radius-delta)))' /** 4px */,
  default: 'var(--td-radius-default, 3px)' /** 3px */,
  md: 'var(--td-radius)' /** 6px */,
  lg: 'var(--td-radius-lg, calc(var(--td-radius) + var(--td-radius-delta)))' /** 8px */,
  xl: 'var(--td-radius-xl, calc(var(--td-radius) + var(--td-radius-delta) * 2))' /** 12px */,
  '2xl': 'var(--td-radius-2xl, calc(var(--td-radius) + var(--td-radius-delta) * 5))' /** 16px */,
  '3xl': 'var(--td-radius-3xl, calc(var(--td-radius) + var(--td-radius-delta) * 9))' /** 24px */,
  '4xl': 'var(--td-radius-4xl, calc(var(--td-radius) + var(--td-radius-delta) * 13))' /** 32px */,
  circle: '50%',
};
