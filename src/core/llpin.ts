import { badCharacter, error, warning } from './issues';
import type { Decoded, Issue } from './types';

const notEncoded = { kind: 'not-encoded' } as const;
const notApplicable = { kind: 'not-applicable' } as const;

const DECODED: Decoded = {
  listed: notApplicable,
  nicCode: notEncoded,
  stateCode: notEncoded,
  stateName: notEncoded,
  year: notEncoded,
  typeCode: notApplicable,
  typeLabel: { kind: 'value', value: 'Limited Liability Partnership' },
  ownership: notApplicable,
  regNumber: notEncoded,
};

export interface LlpinCheck {
  issues: Issue[];
  decoded: Decoded | null;
  corrected: string | null;
}

export function checkLlpin(value: string): LlpinCheck {
  const fail = (issue: Issue): LlpinCheck => ({ issues: [issue], decoded: null, corrected: null });

  const bad = badCharacter(value, /[^A-Z0-9-]+/);
  if (bad) {
    return fail({ ...bad, fix: 'Write it as 3 letters, one hyphen and 4 digits, for example AAB-1234.' });
  }
  const match = /^([A-Z]{3})(-?)(\d{4})$/.exec(value);
  if (!match) {
    return fail(error('LLPIN_FORMAT', 0, value.length,
      'This is not 3 letters, a hyphen and 4 digits.',
      'Write it like AAB-1234.'));
  }
  const [, letters, hyphen, digits] = match as unknown as [string, string, string, string];
  if (digits === '0000') {
    return fail(error('LLPIN_SEQUENCE_ZERO', value.length - 4, value.length,
      'The last 4 digits are 0000; numbering starts at 0001.',
      'Check the number against the LLP certificate.'));
  }
  if (hyphen) return { issues: [], decoded: DECODED, corrected: null };

  const corrected = `${letters}-${digits}`;
  return {
    issues: [warning('LLPIN_NO_HYPHEN', 3, 3, 'The hyphen is missing.', `Write it as ${corrected}.`)],
    decoded: DECODED,
    corrected,
  };
}
