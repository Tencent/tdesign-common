export function chunk<T>(items: readonly T[], size = 1): T[][] {
  const length = Math.floor(size);
  if (!(length > 0)) return [];
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += length) {
    result.push(items.slice(i, i + length));
  }
  return result;
}

export function difference<T>(items: readonly T[], values: readonly T[]): T[] {
  const excluded = new Set(values);
  return items.filter((item) => !excluded.has(item));
}
