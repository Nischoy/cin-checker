import { describeDecoded, KIND_LABEL, STATUS_LABEL } from './describe';
import type { CheckResult } from './types';

const HEADER = [
  'Line', 'Input', 'Checked value', 'Corrected', 'Status', 'Company or LLP', 'Listing status', 'State', 'Year',
  'Company type', 'Ownership', 'Duplicate of line', 'Problems', 'How to fix',
];

/** Quote a cell, and stop spreadsheet programs from running pasted text as a formula. */
function cell(value: string | number): string {
  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function toCsv(results: CheckResult[]): string {
  const rows = results.map((r) => {
    const d = r.decoded ? describeDecoded(r.decoded) : null;
    // A decoded CIN has all 21 characters, so an unreadable state is an unrecognised code at 7–8.
    const state = r.decoded?.stateName.kind === 'unreadable'
      ? `Not recognised (${r.value.slice(6, 8)})`
      : d?.state ?? '';
    return [
      r.line, r.raw, r.value, r.corrected ?? '', STATUS_LABEL[r.status], KIND_LABEL[r.kind],
      d?.listed ?? '', state, d?.year ?? '', d?.companyType ?? '', d?.ownership ?? '',
      r.duplicateOf ?? '',
      r.issues.map((i) => i.problem).join(' | '),
      r.issues.map((i) => i.fix).join(' | '),
    ];
  });
  return [HEADER, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
