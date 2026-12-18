export function tag(name: string): string {
  return `[${name}]`;
}

export function count(n: number): string {
  return `${n} char${n === 1 ? "" : "s"}`;
}

export function pair(key: string, value: string | number): string {
  return `${key}=${value}`;
}