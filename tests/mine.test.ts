import { describe, expect, it } from 'vitest';
import { check } from '../src/core/check';

// Fixed clock so results do not change with the date the tests run.
const NOW = new Date('2026-12-30T10:00:00Z');
const one = (input: string) => check(input, NOW).results[0]!;
const val = <T>(value: T) => ({ kind: 'value' as const, value });

const expectCase1 = (input: string) => {
  const r = one(input);
  expect(r.status).toBe('valid');
  expect(r.issues).toEqual([]);
  expect(r.kind).toBe('company');
  expect(r.decoded?.listed).toEqual(val(true));
  expect(r.decoded?.stateName).toEqual(val('Maharashtra'));
  expect(r.decoded?.year).toEqual(val(1863));
  expect(r.decoded?.ownership).toEqual(val('public'));
};

describe('my cases', () => {
  it('1. listed public company from 1863 is valid', () => {
    expectCase1('L99999MH1863PLC000002');
  });

  it('2. unlisted Nidhi company in Kerala is valid', () => {
    const r = one('U65990KL2021PLN067680');
    expect(r.status).toBe('valid');
    expect(r.issues).toEqual([]);
    expect(r.decoded?.listed).toEqual(val(false));
    expect(r.decoded?.stateName).toEqual(val('Kerala'));
    expect(r.decoded?.year).toEqual(val(2021));
    expect(r.decoded?.typeCode).toEqual(val('PLN'));
    expect(r.decoded?.typeLabel).toEqual(val(expect.stringContaining('Nidhi')));
  });

  it('3. lower case with surrounding spaces gives the same result as case 1', () => {
    const messy = '  l99999mh1863plc000002  ';
    expectCase1(messy);
    // Everything except the untouched original text must match.
    const { raw: _a, ...fromMessy } = one(messy);
    const { raw: _b, ...fromClean } = one('L99999MH1863PLC000002');
    expect(fromMessy).toEqual(fromClean);
  });

  it('4. OPC in 2013 is a warning', () => {
    const r = one('U72200KA2013OPC123456');
    expect(r.status).toBe('warning');
    expect(r.issues.map((i) => i.code)).toEqual(['CIN_OPC_BEFORE_2014']);
  });

  it('5. OPC in 2014 is valid with no warning', () => {
    const r = one('U72200KA2014OPC123456');
    expect(r.status).toBe('valid');
    expect(r.issues).toEqual([]);
  });

  it('6. year 1849 is invalid, with the error on the year', () => {
    const r = one('U72200KA1849PTC123456');
    expect(r.status).toBe('invalid');
    expect(r.issues).toHaveLength(1);
    // Characters 9-12, as 0-based start and exclusive end.
    expect(r.issues[0]).toMatchObject({ severity: 'error', code: 'CIN_YEAR_EARLY', start: 8, end: 12 });
  });
});