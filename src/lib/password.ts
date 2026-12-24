/** Password rules shared by the sign-up form (live checklist) and its schema. */

export type PasswordChecks = {
  length: boolean;
  lower: boolean;
  upper: boolean;
  number: boolean;
  symbol: boolean;
};

export const MIN_LENGTH = 8;
/** Character kinds (lower, upper, number, symbol) a password must mix, at least. */
export const MIN_KINDS = 3;
const STRONG_LENGTH = 12;

export function passwordChecks(password: string): PasswordChecks {
  return {
    length: password.length >= MIN_LENGTH,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };
}

const kinds = (c: PasswordChecks) => [c.lower, c.upper, c.number, c.symbol].filter(Boolean).length;

/** Acceptable: long enough and a mix of at least three character kinds. */
export function isStrongPassword(password: string): boolean {
  const c = passwordChecks(password);
  return c.length && kinds(c) >= MIN_KINDS;
}

/** 0 = empty, 1 weak, 2 fair, 3 good, 4 strong. Drives the 4-segment meter. */
export function passwordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;
  const c = passwordChecks(password);
  const mix = kinds(c);
  if (!c.length || mix <= 1) return 1;
  if (mix === 2) return 2;
  if (mix === 3) return password.length >= STRONG_LENGTH ? 4 : 3;
  return password.length >= STRONG_LENGTH ? 4 : 3;
}

const LOWER = "abcdefghijkmnopqrstuvwxyz"; // no "l"
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no "I" or "O"
const DIGITS = "23456789"; // no "0" or "1"
const SYMBOLS = "!@#$%^&*-_=+?";

/** Unbiased random integer in [0, max) from the browser's secure generator. */
function randomInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

const pick = (set: string) => set[randomInt(set.length)];

/**
 * A random strong password: at least one of each kind, no look-alike characters (l, I, O, 0, 1).
 * Uses crypto.getRandomValues, so call it from an event handler, never during render.
 */
export function generatePassword(length = 16): string {
  const all = LOWER + UPPER + DIGITS + SYMBOLS;
  const chars = [pick(LOWER), pick(UPPER), pick(DIGITS), pick(SYMBOLS)];
  while (chars.length < Math.max(length, MIN_LENGTH)) chars.push(pick(all));
  // Fisher–Yates shuffle so the guaranteed characters are not always first.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
