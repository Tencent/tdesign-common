/**
 * 颜色映射
 */
export const COLOR_MAP = {
  black: 'var(--td-text-color-primary)',
  blue: 'var(--td-brand-color)',
  red: 'var(--td-error-color)',
  orange: 'var(--td-warning-color)',
  green: 'var(--td-success-color)',
};

export function getFormatValue(value: number | undefined | string, decimalPlaces: number, separator: string) {
  const options = {
    minimumFractionDigits: decimalPlaces ?? 0,
    maximumFractionDigits: decimalPlaces ?? 20,
    useGrouping: !!separator,
  };
  if (typeof value !== 'number') return value.toLocaleString().replace(/,|，/g, separator);

  // 分组符和小数点都可能是逗号，按格式化结果的字段类型替换分组符。
  return Intl.NumberFormat(undefined, options)
    .formatToParts(value)
    .map((part) => (part.type === 'group' ? separator : part.value))
    .join('');
}
