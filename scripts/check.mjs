// Checks the built site in dist/. Exits with an error if something would be broken for visitors.
// Leftover [YOUR ...] text is only a warning until the real product details are filled in.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const PAGES = { home: 'index.html', covers: 'covers.html', solar: 'solar.html', salt: 'salt.html' };
const VIEWS = Object.keys(PAGES);
const CHROME = process.env.CHROME || 'google-chrome';
const errors = [];
const warnings = [];

const files = readdirSync('dist', { recursive: true }).filter((f) => /\.(html|js|css)$/.test(f));
if (!existsSync('dist/index.html')) errors.push('index.html is missing');

for (const file of files) {
  const text = readFileSync(join('dist', file), 'utf8');
  // Paths in JS are relative to the page that loads the script, which is the site root here.
  const base = file.endsWith('.js') ? 'dist' : dirname(join('dist', file));

  const refs = new Set();
  for (const m of text.matchAll(/(?:src|href)="([^"{]+)"/g)) refs.add(m[1]);
  for (const m of text.matchAll(/["'(]((?:[\w-]+\/)+[\w-]+\.(?:webp|png|jpe?g|svg|gif|avif|mp4|woff2?))["')]/g)) refs.add(m[1]);
  for (const ref of refs) {
    if (/^(https?:|\/\/|mailto:|tel:|data:)/.test(ref)) continue;
    const [path, anchor] = ref.split('#');
    const clean = path.split('?')[0];
    if (clean && !existsSync(clean.startsWith('/') ? join('dist', clean) : join(base, clean))) errors.push(`${file}: missing file "${ref}"`);
    if (!clean && anchor && !VIEWS.includes(anchor) && !text.includes(`id="${anchor}"`)) errors.push(`${file}: link to unknown section "#${anchor}"`);
  }

  if (file.endsWith('.js')) {
    const run = spawnSync(process.execPath, ['--check', join('dist', file)], { encoding: 'utf8' });
    if (run.status !== 0) errors.push(`${file}: ${run.stderr.trim()}`);
  }
  const left = [...new Set(text.match(/\[YOUR [^\]]+\]|\[PLACEHOLDER[^\]]*\]/g) || [])];
  if (left.length) warnings.push(`${file}: text still to fill in: ${left.join(', ')}`);
}

// Open each page in a real browser: it must draw, with no script errors or missing files.
const titles = new Set();
for (const view of VIEWS) {
  if (!existsSync(`dist/${PAGES[view]}`)) { errors.push(`${PAGES[view]} is missing`); continue; }
  const url = pathToFileURL(resolve('dist', PAGES[view])).href;
  const run = spawnSync(CHROME, ['--headless', '--no-sandbox', '--enable-logging=stderr', '--virtual-time-budget=5000', '--dump-dom', url],
    { encoding: 'utf8', timeout: 60000, maxBuffer: 1 << 26 });
  if (run.error || run.status !== 0) { errors.push(`${view}: browser did not finish (${run.error?.message || `exit ${run.status}`})`); continue; }
  if (!/<div id="root">\s*<\w/.test(run.stdout)) errors.push(`${view}: page is blank`);
  if (/<div id="root"[^>]*data-static/.test(run.stdout)) errors.push(`${view}: the script did not draw the page`);
  // What a search engine reads before any script runs: this product's words and facts only.
  const raw = readFileSync(`dist/${PAGES[view]}`, 'utf8');
  if (raw.includes('{{')) errors.push(`${view}: HTML still holds {{...}} codes`);
  if ((raw.match(/<h1/g) || []).length !== 1) errors.push(`${view}: HTML needs exactly one main heading`);
  try {
    const graph = JSON.parse(raw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    if (view !== 'home' && !graph.find((g) => g['@type'] === 'FAQPage')?.mainEntity.length) errors.push(`${view}: no questions in the structured data`);
  } catch { errors.push(`${view}: structured data is missing or broken`); }
  const title = readFileSync(`dist/${PAGES[view]}`, 'utf8').match(/<title>([^<]*)/)?.[1];
  if (!title || titles.has(title)) errors.push(`${view}: needs its own search title`);
  titles.add(title);
  // The page sets its title from the view it drew, so a different title means the wrong product is showing.
  if (!run.stdout.includes(`<title>${title}</title>`)) errors.push(`${view}: shows a different product or title`);
  for (const line of run.stderr.split('\n')) {
    if (/CONSOLE/.test(line) && /Uncaught|ERR_FILE_NOT_FOUND/.test(line)) errors.push(`${view}: ${line.replace(/^\[[^\]]*\]\s*/, '')}`);
  }
}

const ci = process.env.GITHUB_ACTIONS;
const line = (s) => s.replace(/\r?\n/g, ci ? '%0A' : '\n');
for (const w of warnings) console.log(ci ? `::warning::${line(w)}` : `Warning: ${w}`);
for (const e of errors) console.log(ci ? `::error::${line(e)}` : `Error: ${e}`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
