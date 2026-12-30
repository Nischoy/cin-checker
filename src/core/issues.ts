import type { Issue, IssueCode } from './types';

export const error = (code: IssueCode, start: number, end: number, problem: string, fix: string): Issue => ({
  severity: 'error', code, start, end, problem, fix,
});

export const warning = (code: IssueCode, start: number, end: number, problem: string, fix: string): Issue => ({
  severity: 'warning', code, start, end, problem, fix,
});

/** One error for the first character that is not A-Z, 0-9 (or an allowed extra). */
export function badCharacter(value: string, allowed: RegExp): Issue | null {
  const match = allowed.exec(value);
  if (!match) return null;
  const at = match.index;
  const ch = match[0];
  const name = ch === ' ' ? 'A space' : /[\u200B-\u200D\u2060]/.test(ch) ? 'An invisible character' : `"${ch}"`;
  return error('BAD_CHARACTER', at, at + ch.length,
    `${name} at character ${at + 1} is not allowed.`,
    'Delete it. If the line holds two numbers or a name, put one number on each line.');
}
