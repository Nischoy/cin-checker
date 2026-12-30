// Writes docs/test-rules.md from the test names, so the list cannot drift from the tests.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const tests = JSON.parse(execSync('npx vitest list --json', { encoding: 'utf8' }));
const byFile = new Map();
for (const t of tests) {
  const file = t.file.split('/').pop();
  byFile.set(file, [...(byFile.get(file) ?? []), t.name.replace(' > ', ': ')]);
}
const body = [...byFile].map(([f, names]) => `## ${f}\n\n${names.map((n) => `- ${n}`).join('\n')}`).join('\n\n');
writeFileSync('docs/test-rules.md', `# What each test checks (${tests.length} tests)\n\n${body}\n`);
