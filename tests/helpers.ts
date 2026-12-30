import { check } from '../src/core/check';

export const NOW = new Date('2026-12-30T10:00:00Z');

/** Synthetic CIN; override one part per test. */
export const cin = (p: Partial<Record<'l' | 'nic' | 'st' | 'yr' | 'type' | 'reg', string>> = {}) =>
  `${p.l ?? 'U'}${p.nic ?? '72200'}${p.st ?? 'KA'}${p.yr ?? '2020'}${p.type ?? 'PTC'}${p.reg ?? '098765'}`;

export const one = (input: string, now = NOW) => check(input, now).results[0]!;
export const codes = (input: string, now = NOW) => one(input, now).issues.map((i) => i.code);
