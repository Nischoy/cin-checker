import type { Field } from './types';

/** The wording shown for any decoded field. */
export function describeField<T>(field: Field<T>, format: (value: T) => string = String): string {
  switch (field.kind) {
    case 'value': return format(field.value);
    case 'not-applicable': return 'Not applicable';
    case 'not-encoded': return 'Not encoded in LLPIN';
    case 'unreadable': return 'Could not be read';
  }
}
