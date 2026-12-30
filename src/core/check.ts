import { checkCin } from './cin';
import { detect } from './detect';
import { error } from './issues';
import { LONG_LINE_PREVIEW, MAX_ENTRIES, MAX_LINE_LENGTH } from './limits';
import { checkLlpin } from './llpin';
import { splitLines, type Line } from './normalize';
import type { CheckResult, Issue, Report, Status } from './types';

/** Calendar year in India (UTC+05:30), wherever the browser is. */
export function yearInIndia(now: Date): number {
  return new Date(now.getTime() + 330 * 60_000).getUTCFullYear();
}

const statusOf = (issues: Issue[]): Status =>
  issues.some((i) => i.severity === 'error') ? 'invalid' : issues.length ? 'warning' : 'valid';

function checkLine({ line, raw, value }: Line, currentYear: number): CheckResult {
  const base = { line, raw, value, corrected: null, decoded: null, duplicateOf: null };

  if (value.length > MAX_LINE_LENGTH) {
    const preview = `${value.slice(0, LONG_LINE_PREVIEW)}…`;
    return {
      ...base, raw: preview, value: preview, kind: 'unknown', status: 'invalid',
      issues: [error('LINE_TOO_LONG', 0, preview.length,
        `This line has ${value.length} characters; the limit is ${MAX_LINE_LENGTH}.`,
        'Put one CIN or LLPIN on each line.')],
    };
  }

  const kind = detect(value);
  if (kind === 'unknown') {
    return {
      ...base, kind, status: 'invalid',
      issues: [error('UNRECOGNISED_FORMAT', 0, value.length,
        'This does not look like a CIN or an LLPIN.',
        'Enter a 21-character CIN (like U99999MH1997PTC110002) or an LLPIN (like AAB-1234).')],
    };
  }

  const found = kind === 'company'
    ? { ...checkCin(value, currentYear), corrected: null }
    : checkLlpin(value);
  return { ...base, ...found, kind, status: statusOf(found.issues) };
}

export function check(input: string, now: Date = new Date()): Report {
  const { lines, blankLines } = splitLines(input);
  const currentYear = yearInIndia(now);
  const firstSeen = new Map<string, number>();

  const results = lines.slice(0, MAX_ENTRIES).map((entry) => {
    const result = checkLine(entry, currentYear);
    // AAB4343 and AAB-4343 are the same LLP.
    const key = result.corrected ?? entry.value;
    const first = firstSeen.get(key);
    if (first === undefined) firstSeen.set(key, entry.line);
    else result.duplicateOf = first;
    return result;
  });

  return {
    results,
    blankLines,
    skippedOverLimit: Math.max(0, lines.length - MAX_ENTRIES),
    firstSkippedLine: lines[MAX_ENTRIES]?.line ?? null,
  };
}
