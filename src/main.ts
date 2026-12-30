import { check, yearInIndia } from './core/check';
import { toCsv } from './core/csv';
import { MAX_ENTRIES } from './core/limits';
import type { Report } from './core/types';
import { byId } from './ui/dom';
import { setupInput } from './ui/input';
import { createResultsView } from './ui/results';
import { filterResults, renderSummary, type Filter } from './ui/summary';
import './ui/styles.css';

const section = byId('results');
const message = byId('message');
const stale = byId('stale');
const summary = byId('summary');
const notice = byId('notice');
const empty = byId('empty-filter');
const list = byId<HTMLOListElement>('rows');
const skipped = byId('skipped-blank');
const exportButton = byId<HTMLButtonElement>('export');
const view = createResultsView(list, byId<HTMLButtonElement>('more'));

let report: Report | null = null;
let filter: Filter = 'all';

function show(next: Filter): void {
  if (!report) return;
  filter = next;
  const visible = filterResults(report.results, filter);
  renderSummary(summary, report.results, filter, (f) => {
    show(f);
    // The buttons were redrawn, so put keyboard focus back.
    summary.querySelector<HTMLButtonElement>(`[data-filter="${f}"]`)?.focus();
  });
  view.set(visible);
  list.hidden = visible.length === 0;
  empty.hidden = visible.length !== 0;
  exportButton.disabled = visible.length === 0;
  exportButton.textContent = `Export ${visible.length.toLocaleString('en-IN')} as CSV`;
}

function reset(text = ''): void {
  report = null;
  section.hidden = true;
  stale.hidden = true;
  message.textContent = text;
}

function run(input: string): void {
  const next = check(input);
  if (next.results.length === 0) {
    reset('Nothing to check. Paste at least one CIN or LLPIN, or try the example.');
    return;
  }
  reset();
  report = next;
  section.hidden = false;
  notice.hidden = next.skippedOverLimit === 0;
  notice.textContent = next.skippedOverLimit
    ? `Only the first ${MAX_ENTRIES.toLocaleString('en-IN')} entries were checked. ${next.skippedOverLimit.toLocaleString('en-IN')} more, from line ${next.firstSkippedLine}, were not.`
    : '';
  skipped.hidden = next.blankLines === 0;
  skipped.textContent = `${next.blankLines.toLocaleString('en-IN')} blank ${next.blankLines === 1 ? 'line' : 'lines'} skipped`;
  show('all');
}

exportButton.addEventListener('click', () => {
  if (!report) return;
  // The BOM makes Excel read the file as UTF-8.
  const blob = new Blob(['\uFEFF', toCsv(filterResults(report.results, filter))], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `cin-check-${yearInIndia(new Date())}-${filter}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

setupInput(run, () => reset(), () => {
  message.textContent = '';
  stale.hidden = report === null;
});
