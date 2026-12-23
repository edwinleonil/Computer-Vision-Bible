// Fails the build if any internal link, anchor or image in the built site is broken.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const [, repo = 'Computer-Vision-Bible'] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const files = readdirSync(dist, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html'));
const html = new Map(files.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const ids = new Map([...html].map(([f, t]) => [f, new Set([...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const problems = [];
let count = 0;
for (const [file, text] of html) {
  if (file === '404.html') continue;
  const here = new URL(`http://x/${repo}/${file.replace(/index\.html$/, '')}`);
  for (const [, ref] of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(ref.replaceAll('&amp;', '&'), here);
    if (url.host !== 'x') continue;
    count++;
    const path = decodeURIComponent(url.pathname);
    if (!path.startsWith(`/${repo}/`)) { problems.push(`${file}: ${ref} (outside the site)`); continue; }
    let target = path.slice(repo.length + 2);
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!existsSync(join(dist, target))) problems.push(`${file}: ${ref}`);
    // "#type=ndt" is a tool setting, not a heading.
    else if (url.hash && !url.hash.includes('=') && ids.has(target) && !ids.get(target).has(decodeURIComponent(url.hash.slice(1)))) problems.push(`${file}: ${ref} (no such heading)`);
  }
}
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log(`${count} internal links checked on ${html.size} pages: all good`);
