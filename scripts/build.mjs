// Copies site/ to dist/ and adds a version to local script and style links in every
// HTML page, so browsers and Hostinger's cache pick up a new release straight away.
// Writes index.html (home), covers.html, solar.html and salt.html, each with its own search title, description,
// readable text and structured data. Needs Chrome (set CHROME to its path).
import { spawnSync } from 'node:child_process';
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const version = (process.env.GITHUB_SHA || 'local').slice(0, 8);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });

const SITE = 'https://poolmaxpool.ca/';
const CHROME = process.env.CHROME || 'google-chrome';
const source = readFileSync('dist/index.html', 'utf8');

// index.html holds all four pages as <template>s. They move to views.js, so each page's HTML
// holds only its own words and no {{...}} codes for search engines to read.
const TEMPLATE = /<template id="view-(\w+)" data-title="([^"]+)" data-description="([^"]+)">([\s\S]*?)<\/template>\n?/g;
const views = [...source.matchAll(TEMPLATE)].map(([, view, title, description, body]) => ({ view, title, description, body }));
if (views.length !== 4) throw new Error(`index.html: expected 4 page templates, found ${views.length}`);
if (views.some((v) => /`|\$\{/.test(v.body))) throw new Error('index.html: a template holds a backtick or ${, which views.js cannot carry');
writeFileSync('dist/views.js', views.map((v) => `(function () { var t = document.createElement('template'); t.id = 'view-${v.view}'; t.dataset.title = ${JSON.stringify(v.title)}; t.innerHTML = String.raw\`${v.body}\`; document.body.appendChild(t); })();\n`).join(''));
const shell = source.replace(TEMPLATE, '').replace('<script src="app.js">', '<script src="views.js"></script>\n<script src="app.js">');

// Facts search engines can read without guessing: who Poolmax is, and the questions shown on the page.
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
function structuredData(v, url) {
  const company = {
    '@type': 'Organization', '@id': `${SITE}#company`, name: 'Poolmax', legalName: 'Shenzhen Poolmax Pool Equipment Co., Ltd.',
    url: SITE, logo: `${SITE}img/logo.webp`, email: 'monica@poolmaxpool.com', telephone: '+86-136-1281-8132',
    address: { '@type': 'PostalAddress', addressLocality: 'Shenzhen', addressCountry: 'CN' },
  };
  const faq = [...v.body.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)]
    .map(([, q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } }));
  const graph = [company];
  if (v.view === 'home') graph.push({ '@type': 'WebSite', '@id': `${SITE}#site`, url: SITE, name: 'Poolmax', inLanguage: 'en', publisher: { '@id': company['@id'] } });
  if (faq.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, url, name: v.title, inLanguage: 'en', publisher: { '@id': company['@id'] }, mainEntity: faq });
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>\n`;
}

const fileOf = (view) => (view === 'home' ? 'index.html' : `${view}.html`);
for (const v of views) {
  const url = v.view === 'home' ? SITE : `${SITE}${v.view}.html`;
  const page = shell
    .replace(/<title>[^<]*/, () => `<title>${v.title}`)
    .replace(/((?:name="|property="og:)description" content=")[^"]*/g, (_, start) => start + v.description)
    .replace(/(property="og:title" content=")[^"]*/, (_, start) => start + v.title)
    .replace(/(property="og:url" content="|rel="canonical" href=")[^"]*/g, (_, start) => start + url)
    .replace('</head>', () => `${structuredData(v, url)}</head>`);
  writeFileSync(`dist/${fileOf(v.view)}`, page);
}

// Draw each page once in a browser and keep the result in its HTML, for readers that run no script.
// Visitors never see this copy: the script replaces it with the live page.
for (const v of views) {
  const path = `dist/${fileOf(v.view)}`;
  const run = spawnSync(CHROME, ['--headless', '--no-sandbox', '--window-size=1366,900', '--force-prefers-reduced-motion', '--virtual-time-budget=5000', '--dump-dom', pathToFileURL(resolve(path)).href],
    { encoding: 'utf8', timeout: 60000, maxBuffer: 1 << 26 });
  if (run.error || run.status !== 0) throw new Error(`${v.view}: browser did not finish (${run.error?.message || `exit ${run.status}`})`);
  const drawn = run.stdout.match(/<div id="root">([\s\S]*)<\/div><!--\/root-->/)?.[1];
  if (!drawn?.includes('<h1')) throw new Error(`${v.view}: nothing was drawn`);
  writeFileSync(path, readFileSync(path, 'utf8').replace('<div id="root"></div>', () => `<div id="root" data-static>${drawn}</div>`));
}

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const path = join('dist', file);
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replace(/((?:src|href)=")(?!https?:|\/\/)([^"?#]+\.(?:js|css))"/g, `$1$2?v=${version}"`));
}
console.log(`Built dist/ (version ${version})`);
