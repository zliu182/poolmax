// Copies site/ to dist/ and adds a version to local script and style links in every
// HTML page, so browsers and Hostinger's cache pick up a new release straight away.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const version = (process.env.GITHUB_SHA || 'local').slice(0, 8);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const path = join('dist', file);
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replace(/((?:src|href)=")(?!https?:|\/\/)([^"?#]+\.(?:js|css))"/g, `$1$2?v=${version}"`));
}
console.log(`Built dist/ (version ${version})`);
