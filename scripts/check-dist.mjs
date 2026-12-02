// Fails the build if sample, draft or dev-only content reached the public output in dist/.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const MARKERS = [
  'data-draft',
  'TESTO DI ESEMPIO',
  'RECENSIONE DI ESEMPIO',
  'CREDENZIALE DI ESEMPIO',
  'Segnaposto',
  'Foto da inserire',
  'Da confermare',
  'Solo sviluppo',
  '/__dev/',
  'lavori-realizzati/esempio-',
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (/\.(html|xml|js|txt|json|css)$/.test(entry.name)) yield path;
  }
}

const problems = [];
let files = 0;
for await (const file of walk(DIST)) {
  files++;
  const text = await readFile(file, 'utf8');
  for (const m of MARKERS) if (text.includes(m)) problems.push(`${file}: contains "${m}"`);
  // CSS files may be served without a charset: non-ASCII `content` values then render as mojibake.
  if (file.endsWith('.css') && /[^\x00-\x7F]/.test(text)) problems.push(`${file}: non-ASCII character in CSS (use a \\XXXX escape)`);
}

if (problems.length) {
  console.error('✖ Problemi nella build pubblica:\n' + problems.join('\n'));
  process.exit(1);
}
console.log(`✔ check-dist: ${files} file controllati, nessun contenuto di esempio o bozza.`);
