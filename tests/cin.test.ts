import { describe, expect, it } from 'vitest';
import { cin, codes, one } from './helpers';

describe('CIN structure', () => {
  it('a well-formed CIN is valid and every segment is decoded', () => {
    const r = one(cin());
    expect([r.status, r.kind]).toEqual(['valid', 'company']);
    expect(r.decoded?.listed).toEqual({ kind: 'value', value: false });
    expect(r.decoded?.stateName).toEqual({ kind: 'value', value: 'Karnataka' });
    expect(r.decoded?.year).toEqual({ kind: 'value', value: 2020 });
    expect(r.decoded?.ownership).toEqual({ kind: 'value', value: 'private' });
  });
  it('length must be 21, and the message counts what is missing', () => {
    const r = one(cin().slice(0, 20));
    expect(r.issues[0]?.code).toBe('CIN_LENGTH');
    expect(r.issues[0]?.fix).toContain('1 missing character');
    expect(codes(cin() + '1')).toEqual(['CIN_LENGTH']);
  });
  it('a space inside is an error at its position, not silently removed', () => {
    const r = one('U72200 KA2020PTC098765');
    expect(r.issues[0]).toMatchObject({ code: 'BAD_CHARACTER', start: 6, end: 7 });
  });
  it('character 1 must be L or U', () => {
    expect(codes(cin({ l: 'P' }))).toEqual(['CIN_LISTING']);
    expect(one(cin({ l: 'L', type: 'PLC' })).decoded?.listed).toEqual({ kind: 'value', value: true });
  });
  it('industry code must be 5 digits, with an O-for-0 hint', () => {
    const r = one(cin({ nic: '722O0' }));
    expect(r.issues[0]?.code).toBe('CIN_NIC');
    expect(r.issues[0]?.fix).toContain('72200');
  });
  it('industry code 99999 is accepted (real example: Cineyug Entertainment)', () => {
    expect(one('U99999MH1997PTC110002').status).toBe('valid');
  });
  it('industry code 00000 is a warning', () => {
    expect(codes(cin({ nic: '00000' }))).toEqual(['CIN_NIC_ZERO']);
  });
  it('registration number must be 6 digits and not 000000', () => {
    expect(codes(cin({ reg: '000000' }))).toEqual(['CIN_REG_NUMBER']);
    expect(codes(cin({ reg: '09876A' }))).toEqual(['CIN_REG_NUMBER']);
  });
  it('all segment errors are reported together and readable parts still decode', () => {
    const r = one(cin({ l: 'X', st: 'XX' }));
    expect(r.issues.map((i) => i.code)).toEqual(['CIN_LISTING', 'CIN_STATE_UNKNOWN']);
    expect(r.decoded?.year).toEqual({ kind: 'value', value: 2020 });
    expect(r.decoded?.stateName).toEqual({ kind: 'unreadable' });
  });
});

describe('CIN state codes', () => {
  it('an unknown state code is invalid and worded "not ... recognises"', () => {
    const r = one(cin({ st: 'XX' }));
    expect(r.status).toBe('invalid');
    expect(r.issues[0]?.problem).toContain('not a state code this tool recognises');
  });
  it.each(['TG', 'OR', 'UR', 'UA', 'BH', 'CG'])('older or alternate code %s is a warning', (st) => {
    const r = one(cin({ st }));
    expect(r.status).toBe('warning');
    expect(r.issues[0]?.code).toBe('CIN_STATE_VARIANT');
  });
  it.each(['TS', 'PN', 'TZ', 'MH', 'CT'])('current code %s raises nothing', (st) => {
    expect(one(cin({ st })).status).toBe('valid');
  });
  it.each(['DC', 'MR', 'ME', 'UW', 'WR'])('2026 code %s with an earlier year is a warning, not an error', (st) => {
    expect(codes(cin({ st }))).toEqual(['CIN_STATE_NEWER_THAN_YEAR']);
    expect(codes(cin({ st, yr: '2026' }))).toEqual([]);
  });
});

describe('CIN year', () => {
  it('year must be 4 digits', () => {
    expect(codes(cin({ yr: '20A0' }))).toEqual(['CIN_YEAR_FORMAT']);
  });
  it('1850 is the earliest year allowed', () => {
    expect(codes(cin({ yr: '1849', type: 'PLC' }))).toEqual(['CIN_YEAR_EARLY']);
    expect(codes(cin({ yr: '1850', type: 'PLC' }))).toEqual([]);
  });
  it('a future year is invalid', () => {
    expect(codes(cin({ yr: '2027' }))).toEqual(['CIN_YEAR_FUTURE']);
  });
  it('the current year follows the clock in India, not a fixed number', () => {
    const newYearInIndia = new Date('2026-12-31T18:30:00Z');
    expect(codes(cin({ yr: '2027' }), newYearInIndia)).toEqual([]);
    expect(codes(cin({ yr: '2027' }), new Date('2026-12-31T18:29:00Z'))).toEqual(['CIN_YEAR_FUTURE']);
  });
});

describe('CIN company type', () => {
  it.each([
    ['PTC', 'private'], ['PLC', 'public'], ['OPC', 'private'], ['FTC', 'private'],
    ['NPL', 'not-specified'], ['GOI', 'not-specified'], ['SGC', 'not-specified'],
    ['ULL', 'public'], ['ULT', 'private'], ['GAP', 'public'], ['GAT', 'private'],
    ['FLC', 'public'], ['PLN', 'public'],
  ])('type %s maps to ownership %s', (type, ownership) => {
    expect(one(cin({ type })).decoded?.ownership).toEqual({ kind: 'value', value: ownership });
  });
  it.each(['NTH', 'PVT', 'LTD', 'ZZZ'])('unknown type %s is invalid and worded "not ... recognises"', (type) => {
    const r = one(cin({ type }));
    expect(r.status).toBe('invalid');
    expect(r.issues[0]?.problem).toContain('not a company type code this tool recognises');
  });
  it('type LLP points the user to the LLPIN', () => {
    expect(one(cin({ type: 'LLP' })).issues[0]?.fix).toContain('LLPIN');
  });
});

describe('CIN cross-field', () => {
  it('OPC before 2014 is a warning', () => {
    expect(codes(cin({ type: 'OPC', yr: '2013' }))).toEqual(['CIN_OPC_BEFORE_2014']);
    expect(codes(cin({ type: 'OPC', yr: '2014' }))).toEqual([]);
  });
  it('listed (L) with FTC is a warning', () => {
    expect(codes(cin({ l: 'L', type: 'FTC' }))).toEqual(['CIN_FTC_LISTED']);
  });
});
