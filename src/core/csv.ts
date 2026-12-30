import { describeDecoded, KIND_LABEL, STATUS_LABEL } from './describe';
import type { CheckResult } from './types';

const HEADER = [
  'Line', 'Input', 'Checked value', 'Corrected', 'Status', 'Company or LLP', 'Listed', 'State', 'Year',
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
    return [
      r.line, r.raw, r.value, r.corrected ?? '', STATUS_LABEL[r.status], KIND_LABEL[r.kind],
      d?.listed ?? '', d?.state ?? '', d?.year ?? '', d?.companyType ?? '', d?.ownership ?? '',
      r.duplicateOf ?? '',
      r.issues.map((i) => i.problem).join(' | '),
      r.issues.map((i) => i.fix).join(' | '),
    ];
  });
  return [HEADER, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
