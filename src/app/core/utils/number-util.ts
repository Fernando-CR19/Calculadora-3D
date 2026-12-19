export function isValidNumber(value: number | null): value is number {
  return typeof value === 'number' && !Number.isNaN(value);
}
