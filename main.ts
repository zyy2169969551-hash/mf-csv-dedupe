// CSV dedupe: header once, exact duplicate whole lines removed, keep first.
import fs from 'node:fs';
export function dedupe(text) {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const seen = new Set(); const out = [];
  for (const line of lines) {
    const l = line.endsWith('\r') ? line.slice(0, -1) : line;
    if (!seen.has(l)) { seen.add(l); out.push(l); }
  }
  return out.length ? out.join('\n') + '\n' : '';
}
function main() {
  let files = [];
  try { files = fs.readdirSync('/input').filter(f => f.endsWith('.in')).sort(); } catch {}
  if (files.length) {
    fs.mkdirSync('/output', { recursive: true });
    for (const f of files)
      fs.writeFileSync('/output/' + f.slice(0, -3) + '.out',
        dedupe(fs.readFileSync('/input/' + f, 'utf8')));
  } else process.stdout.write(dedupe(fs.readFileSync(0, 'utf8')));
}
main();
