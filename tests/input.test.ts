import { describe, expect, it } from 'vitest';
import { check } from '../src/core/check';
import { MAX_ENTRIES, MAX_LINE_LENGTH } from '../src/core/limits';
import { cin, NOW, one } from './helpers';

describe('input handling', () => {
  it('spaces, tabs and zero-width characters at the ends are trimmed, letters uppercased', () => {
    const r = one(`\u200B \t${cin().toLowerCase()}  \u00A0`);
    expect([r.value, r.status]).toEqual([cin(), 'valid']);
  });
  it('look-alike non-ASCII letters are not converted into valid ones', () => {
    expect(one('AAſ-1234').status).toBe('invalid');
  });
  it('blank lines are skipped and original line numbers are kept (any newline style)', () => {
    const report = check(`\r\n${cin()}\r\n   \r\nAAB-1234\n`, NOW);
    expect(report.results.map((r) => r.line)).toEqual([2, 4]);
    expect(report.blankLines).toBe(2);
  });
  it('empty input gives an empty report', () => {
    expect(check('', NOW)).toMatchObject({ results: [], blankLines: 0, skippedOverLimit: 0 });
  });
  it('text that is neither a CIN nor an LLPIN says so', () => {
    const r = one('Reliance Industries Limited');
    expect([r.kind, r.issues[0]?.code]).toEqual(['unknown', 'UNRECOGNISED_FORMAT']);
  });
  it('a CIN cut short still gets the length error, not "unrecognised"', () => {
    expect(one(cin().slice(0, 12)).issues[0]?.code).toBe('CIN_LENGTH');
  });
  it('a repeat is marked with the first line, including hyphenless LLPIN repeats', () => {
    const report = check('AAB-1234\naab1234', NOW);
    expect(report.results[1]?.duplicateOf).toBe(1);
  });
});

describe('limits', () => {
  it(`a line over ${MAX_LINE_LENGTH} characters is rejected and truncated`, () => {
    const r = one('A'.repeat(10_000));
    expect(r.issues[0]?.code).toBe('LINE_TOO_LONG');
    expect(r.value.length).toBeLessThan(50);
    expect(one('A'.repeat(MAX_LINE_LENGTH)).issues[0]?.code).not.toBe('LINE_TOO_LONG');
  });
  it(`only the first ${MAX_ENTRIES} non-blank lines are checked, and the rest are counted`, () => {
    const report = check('\n' + 'AAB-1234\n'.repeat(MAX_ENTRIES + 3), NOW);
    expect(report.results).toHaveLength(MAX_ENTRIES);
    expect(report.skippedOverLimit).toBe(3);
    expect(report.firstSkippedLine).toBe(MAX_ENTRIES + 2);
  });
});
