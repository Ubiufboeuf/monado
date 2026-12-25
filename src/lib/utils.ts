export function limit (min: number, n: number, max?: number) {
  return Math.max(min, max ? Math.min(n, max) : n)
}
