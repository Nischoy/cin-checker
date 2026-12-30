import type { EntityKind } from './types';

/** Guess what the person meant, so a mistyped ID still gets a specific error. */
export function detect(value: string): EntityKind {
  if (value.length <= 12 && /^[A-Z]{3}[^A-Z0-9]*\d/.test(value)) return 'llp';
  // A CIN, possibly mistyped: long, with a run of digits early on.
  if (value.length >= 15 && /^[A-Z0-9][^A-Z0-9]*[0-9OIL]{3}/.test(value)) return 'company';
  // A CIN cut short: L or U followed by the industry code.
  if (/^[LU]\d{4}/.test(value)) return 'company';
  return 'unknown';
}
