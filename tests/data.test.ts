import { describe, expect, it } from 'vitest';
import { COMPANY_TYPES } from '../src/core/data/companyTypes';
import { STATE_CODES } from '../src/core/data/states';

describe('data/', () => {
  it('every code carries a source URL or "unverified"', () => {
    for (const entry of [...Object.values(STATE_CODES), ...Object.values(COMPANY_TYPES)]) {
      expect(entry.source).toMatch(/^(https:\/\/|unverified$)/);
    }
  });
  it('every variant points to a real current code', () => {
    for (const s of Object.values(STATE_CODES)) {
      if (s.variantOf) expect(STATE_CODES[s.variantOf]?.variantOf).toBeUndefined();
      if (s.variantOf) expect(STATE_CODES[s.variantOf]).toBeDefined();
    }
  });
});
