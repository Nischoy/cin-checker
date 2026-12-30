import { byId } from './dom';

// Made-up numbers, one for each kind of result.
const EXAMPLE = [
  'U72200KA2020PTC098765',
  'U74999TG2013OPC012345',
  'U72200XX2020PTC098765',
  'AAB-1234',
  'AAB4343',
  'u72200ka2020ptc098765',
].join('\n');

export function setupInput(onCheck: (text: string) => void, onClear: () => void, onEdit: () => void): void {
  const box = byId<HTMLTextAreaElement>('input');
  const run = () => onCheck(box.value);

  byId('check').addEventListener('click', run);
  byId('example').addEventListener('click', () => {
    box.value = EXAMPLE;
    run();
  });
  byId('clear').addEventListener('click', () => {
    box.value = '';
    onClear();
    box.focus();
  });
  box.addEventListener('input', onEdit);
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run();
  });
}
