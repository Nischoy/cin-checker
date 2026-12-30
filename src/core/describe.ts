import type { Decoded, EntityKind, Field, Ownership, Status } from './types';

/** The wording shown for any decoded field. */
export function describeField<T>(field: Field<T>, format: (value: T) => string = String): string {
  switch (field.kind) {
    case 'value': return format(field.value);
    case 'not-applicable': return 'Not applicable';
    case 'not-encoded': return 'Not encoded in LLPIN';
    case 'unreadable': return 'Could not be read';
  }
}

export const STATUS_LABEL: Record<Status, string> = {
  invalid: 'Invalid',
  warning: 'Valid with warning',
  valid: 'Valid format',
};

export const KIND_LABEL: Record<EntityKind, string> = { company: 'Company', llp: 'LLP', unknown: 'Unknown' };

const OWNERSHIP_LABEL: Record<Ownership, string> = {
  public: 'Public',
  private: 'Private',
  'not-specified': 'Not specified in code',
  'not-applicable': 'Not applicable',
};

/** Decoded values as display text, shared by the screen and the CSV. */
export function describeDecoded(d: Decoded) {
  return {
    listed: describeField(d.listed, (v) => (v ? 'Listed' : 'Unlisted')),
    state: describeField(d.stateName),
    year: describeField(d.year),
    companyType: describeField(d.typeLabel),
    ownership: describeField(d.ownership, (v) => OWNERSHIP_LABEL[v]),
  };
}
