export interface Line {
  line: number;
  raw: string;
  value: string;
}

// Zero-width characters are not covered by String.trim(); they arrive with web and Word pastes.
const EDGES = /^[\s\u200B-\u200D\u2060]+|[\s\u200B-\u200D\u2060]+$/g;

/** Trim and uppercase ASCII letters only, so look-alike letters are never silently converted. */
export function clean(raw: string): string {
  return raw.replace(EDGES, '').replace(/[a-z]/g, (c) => c.toUpperCase());
}

export function splitLines(input: string): { lines: Line[]; blankLines: number } {
  const all = input.split(/\r\n|\r|\n/);
  // A trailing newline is not an extra blank line.
  if (all.length && all[all.length - 1] === '') all.pop();
  const lines: Line[] = [];
  let blankLines = 0;
  all.forEach((raw, i) => {
    const value = clean(raw);
    if (value === '') blankLines++;
    else lines.push({ line: i + 1, raw, value });
  });
  return { lines, blankLines };
}
