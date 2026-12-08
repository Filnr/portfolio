/** Concatena classes condicionalmente, ignorando valores falsy. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Interpola linearmente duas cores hex (#rrggbb). */
export function mixHex(from: string, to: string, t: number): string {
  const clamp = Math.min(1, Math.max(0, t));
  const a = parseInt(from.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const channel = (shift: number) => {
    const ca = (a >> shift) & 0xff;
    const cb = (b >> shift) & 0xff;
    return Math.round(ca + (cb - ca) * clamp);
  };
  const r = channel(16);
  const g = channel(8);
  const bl = channel(0);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

/** Easing cúbico compartilhado com o CSS (--ease-precise). */
export const EASE_PRECISE = [0.22, 1, 0.36, 1] as const;
