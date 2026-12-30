import { describe, expect, it } from 'vitest';
import { check } from '../src/core/check';
import { toCsv } from '../src/core/csv';
import { cin, NOW } from './helpers';

const lines = (input: string) => toCsv(check(input, NOW).results).trimEnd().split('\r\n');

describe('CSV export', () => {
  it('has a header and one row for each result given', () => {
    const out = lines(`${cin()}\nAAB-1234`);
    expect(out).toHaveLength(3);
    expect(out[1]).toContain('"Valid format","Company","Unlisted","Karnataka","2020"');
    expect(out[2]).toContain('"Not encoded in LLPIN"');
  });
  it('pasted text that looks like a formula is neutralised', () => {
    expect(lines('=HYPERLINK("x")')[1]).toContain(`"'=HYPERLINK(""x"")"`);
  });
  it('a duplicate row carries the first line number', () => {
    expect(lines('AAB-1234\nAAB-1234')[2]).toContain(',"1",');
  });
});
