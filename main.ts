// Remove exact duplicate CSV rows, keeping the first occurrence of each line.
// The header is just the first line, so it survives exactly once.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

export function dedupe(input: string): string {
  if (input === '') return '';
  const rows = input.split('\n');
  if (rows[rows.length - 1] === '') rows.pop();
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const row of rows) {
    const clean = row.endsWith('\r') ? row.slice(0, -1) : row;
    if (seen.has(clean)) continue;
    seen.add(clean);
    kept.push(clean);
  }
  return kept.length === 0 ? '' : kept.join('\n') + '\n';
}

function inputFiles(): string[] {
  try {
    return readdirSync('/input').filter((name) => name.endsWith('.in')).sort();
  } catch {
    return [];
  }
}

const files = inputFiles();
if (files.length === 0) {
  process.stdout.write(dedupe(readFileSync(0, 'utf8')));
} else {
  mkdirSync('/output', { recursive: true });
  for (const name of files) {
    const cleaned = dedupe(readFileSync(`/input/${name}`, 'utf8'));
    writeFileSync(`/output/${name.replace(/\.in$/, '.out')}`, cleaned);
  }
}
