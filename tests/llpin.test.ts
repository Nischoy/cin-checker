import { describe, expect, it } from 'vitest';
import { describeField } from '../src/core/describe';
import { codes, one } from './helpers';

describe('LLPIN', () => {
  it('3 letters, hyphen, 4 digits is valid', () => {
    const r = one('AAB-1234');
    expect([r.status, r.kind]).toEqual(['valid', 'llp']);
  });
  it('a missing hyphen is a warning and the corrected form is returned', () => {
    const r = one('aab4343');
    expect([r.status, r.corrected]).toEqual(['warning', 'AAB-4343']);
    expect(r.issues[0]?.fix).toContain('AAB-4343');
  });
  it('listed is "Not applicable"; state and year are "Not encoded in LLPIN"', () => {
    const d = one('AAB-1234').decoded!;
    expect(describeField(d.listed)).toBe('Not applicable');
    expect(describeField(d.stateName)).toBe('Not encoded in LLPIN');
    expect(describeField(d.year)).toBe('Not encoded in LLPIN');
    expect(describeField(d.ownership)).toBe('Not applicable');
  });
  it('there is no upper limit on the letters', () => {
    expect(one('ACZ-9026').status).toBe('valid');
    expect(one('ZZZ-0001').status).toBe('valid');
  });
  it('sequence 0000 is invalid', () => {
    expect(codes('AAB-0000')).toEqual(['LLPIN_SEQUENCE_ZERO']);
  });
  it.each(['AAB/1234', 'AAB_1234', 'AAB 1234'])('wrong separator in "%s" is invalid', (v) => {
    expect(codes(v)).toEqual(['BAD_CHARACTER']);
  });
  it.each(['AAB-123', 'AAB-12345', 'AAB--1234', 'AAB-12A4'])('wrong shape "%s" is invalid', (v) => {
    expect(codes(v)).toEqual(['LLPIN_FORMAT']);
  });
});
