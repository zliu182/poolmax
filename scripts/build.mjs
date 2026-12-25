// Copies site/ to dist/ and adds a version to local script and style links in every
// HTML page, so browsers and Hostinger's cache pick up a new release straight away.
// Also writes solar.html and salt.html: the same page with its own search title and description.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const version = (process.env.GITHUB_SHA || 'local').slice(0, 8);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });

const home = readFileSync('dist/index.html', 'utf8');
for (const [, view, title, description] of home.matchAll(/<template id="view-(\w+)" data-title="([^"]+)" data-description="([^"]+)">/g)) {
  if (view === 'covers') continue; // index.html
  const url = `https://poolmaxpool.ca/${view}.html`;
  const page = home
    .replace(/<title>[^<]*/, () => `<title>${title}`)
    .replace(/((?:name="|property="og:)description" content=")[^"]*/g, (_, start) => start + description)
    .replace(/(property="og:title" content=")[^"]*/, (_, start) => start + title)
    .replace(/(property="og:url" content="|rel="canonical" href=")[^"]*/g, (_, start) => start + url);
  writeFileSync(`dist/${view}.html`, page);
}

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const path = join('dist', file);
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replace(/((?:src|href)=")(?!https?:|\/\/)([^"?#]+\.(?:js|css))"/g, `$1$2?v=${version}"`));
}
console.log(`Built dist/ (version ${version})`);
