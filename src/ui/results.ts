import { describeDecoded, KIND_LABEL, STATUS_LABEL } from '../core/describe';
import type { CheckResult, Issue } from '../core/types';
import { el } from './dom';
import { STATUS_ICON } from './icons';

export const BATCH_SIZE = 100;

const visible = (text: string) => text.replace(/[\u200B-\u200D\u2060]/g, '⟨invisible⟩');

/** The number, shown once, with every faulty part marked. Errors take priority where ranges overlap. */
function markedNumber(value: string, issues: Issue[]): HTMLElement {
  const severity: (Issue['severity'] | null)[] = Array.from({ length: value.length }, () => null);
  let caretAt = -1;
  for (const i of issues) {
    // Marking the whole value would point at nothing in particular.
    if (i.start === 0 && i.end >= value.length) continue;
    if (i.start === i.end) {
      caretAt = i.start;
      continue;
    }
    for (let at = i.start; at < i.end; at++) {
      if (severity[at] !== 'error') severity[at] = i.severity;
    }
  }

  const code = el('code', { class: 'number' });
  let from = 0;
  for (let at = 1; at <= value.length; at++) {
    if (at < value.length && severity[at] === severity[from] && at !== caretAt) continue;
    if (from === caretAt) code.append(el('mark', { class: 'warning' }, '‸'));
    const part = visible(value.slice(from, at));
    const level = severity[from];
    code.append(level ? el('mark', { class: level }, part) : part);
    from = at;
  }
  return code;
}

function issueItem(issue: Issue): HTMLElement {
  return el('li', { class: issue.severity },
    el('p', {}, el('strong', {}, issue.severity === 'error' ? 'Error: ' : 'Warning: '), issue.problem),
    el('p', { class: 'fix' }, el('strong', {}, 'Fix: '), issue.fix));
}

function details(r: CheckResult): HTMLElement | null {
  if (!r.decoded) return null;
  const d = describeDecoded(r.decoded);
  // An unrecognised code is shown as typed. Decoded results always have the full 21 characters.
  const orUnknown = (kind: string, text: string, start: number, end: number) =>
    r.kind === 'company' && kind === 'unreadable' ? `Not recognised (${r.value.slice(start, end)})` : text;

  const rows: [string, string][] = [
    ['State', orUnknown(r.decoded.stateName.kind, d.state, 6, 8)],
    ['Year', d.year],
    ['Listing status', d.listed],
  ];
  // For an LLP the badge in the header already says what it is.
  if (r.kind === 'company') {
    const type = r.decoded.typeLabel.kind === 'value'
      ? `${d.companyType} · ${d.ownership}`
      : orUnknown(r.decoded.typeLabel.kind, d.companyType, 12, 15);
    rows.unshift(['Company type', type]);
  }
  return el('dl', {}, ...rows.map(([term, text]) => el('div', {}, el('dt', {}, term), el('dd', {}, text))));
}

function card(r: CheckResult): HTMLLIElement {
  const meta = el('div', { class: 'meta' }, el('span', {}, `Line ${r.line}`));
  if (r.kind !== 'unknown') meta.append(el('span', { class: 'kind' }, KIND_LABEL[r.kind]));
  if (r.duplicateOf !== null) meta.append(el('span', { class: 'duplicate' }, `Duplicate of line ${r.duplicateOf}`));

  const badge = el('span', { class: `badge ${r.status}` },
    el('span', { 'aria-hidden': 'true' }, STATUS_ICON[r.status]), STATUS_LABEL[r.status]);

  const node = el('li', { class: 'card' },
    el('div', { class: 'card-head' }, meta, badge),
    markedNumber(r.value, r.issues));
  if (r.issues.length) node.append(el('ul', { class: 'issues' }, ...r.issues.map(issueItem)));
  const grid = details(r);
  if (grid) node.append(grid);
  return node;
}

/** Draws BATCH_SIZE cards at a time, so a long list does not freeze a phone. */
export function createResultsView(list: HTMLOListElement, more: HTMLButtonElement) {
  let items: CheckResult[] = [];
  let shown = 0;

  const showNext = () => {
    const batch = document.createDocumentFragment();
    for (const r of items.slice(shown, shown + BATCH_SIZE)) batch.append(card(r));
    list.append(batch);
    shown = Math.min(shown + BATCH_SIZE, items.length);
    const left = items.length - shown;
    more.hidden = left === 0;
    more.textContent = `Show ${Math.min(left, BATCH_SIZE)} more (${shown.toLocaleString('en-IN')} of ${items.length.toLocaleString('en-IN')} shown)`;
  };
  more.addEventListener('click', showNext);

  return {
    set(next: CheckResult[]) {
      items = next;
      shown = 0;
      list.replaceChildren();
      showNext();
    },
  };
}
