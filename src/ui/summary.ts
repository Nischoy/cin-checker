import type { CheckResult, Status } from '../core/types';
import { el } from './dom';
import { STATUS_ICON } from './icons';

export type Filter = 'all' | Status;

export const filterResults = (results: CheckResult[], filter: Filter): CheckResult[] =>
  filter === 'all' ? results : results.filter((r) => r.status === filter);

const OPTIONS: [Filter, string][] = [
  ['all', 'All'],
  ['invalid', 'Invalid'],
  ['warning', 'Valid with warning'],
  ['valid', 'Valid format'],
];

export function renderSummary(
  host: HTMLElement,
  results: CheckResult[],
  active: Filter,
  onSelect: (filter: Filter) => void,
): void {
  host.replaceChildren(...OPTIONS.map(([filter, label]) => {
    const count = filterResults(results, filter).length;
    const button = el('button', { type: 'button', 'aria-pressed': String(filter === active), 'data-filter': filter });
    if (filter !== 'all') button.append(el('span', { 'aria-hidden': 'true' }, `${STATUS_ICON[filter]} `));
    button.append(`${label}: ${count.toLocaleString('en-IN')}`);
    button.addEventListener('click', () => onSelect(filter));
    return button;
  }));
}
