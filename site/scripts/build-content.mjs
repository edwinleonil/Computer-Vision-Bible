// Turns the single Markdown guide into one page per topic, plus the data used by the tools.
// Edit Machine-Vision-Technology-Guide.md, never the generated files.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const site = fileURLToPath(new URL('..', import.meta.url));
const root = join(site, '..');
const GUIDE = 'Machine-Vision-Technology-Guide.md';
const [, repo = 'Computer-Vision-Bible'] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const base = `/${repo}`;

/** Sections split into one page per ### heading; the others stay as one page. */
const SPLIT = new Set([4, 5, 11, 12, 14]);

const GROUPS = [
  ['Choose a technology', [1, 2, 3, 15, 16, 17]],
  ['Cameras and 3D', [4]],
  ['Lighting and optics', [5]],
  ['Processing and AI', [6, 7, 8, 9]],
  ['Build and validate', [10, 18]],
  ['Applications', [11, 12, 13]],
  ['Non-destructive testing', [14]],
  ['Reference', [19, 20, 21]],
];

/** Interactive tools placed straight after the figure that explains the same idea. */
const TOOL_AFTER_FIGURE = {
  'shutter-and-motion-blur': ['blur'],
  'area-scan-vs-line-scan': ['linescan'],
  '3d-geometry-charts': ['stereo'],
  'lighting-techniques': ['lighting'],
  'pixels-per-feature': ['resolution'],
  'lens-geometry': ['lens', 'dof'],
  'image-processing-steps': ['threshold'],
  'decision-threshold': ['decision'],
  'eddy-current-depth': ['eddy'],
  'ct-magnification': ['ct'],
};
const TOOL_AFTER_TEXT = { '**Rare defects change what a reject means.**': 'samples', '**Ultrasonic wavelength.**': 'ultrasound' };

const DATASETS = {
  vision: ['Vision technologies', '15.1 Acquisition technologies'],
  three: ['3D technologies', '4.7.9 3D technology comparison'],
  ndt: ['NDT methods', '14.5 NDT comparison matrix'],
};

const slugify = (h) => h.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => s.replace(/\*\*/g, '').replace(/\\(.)/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();

const lines = readFileSync(join(root, GUIDE), 'utf8').replace(/\r\n/g, '\n').split('\n');

// 1. Cut the guide into pages.
const pages = [];
let page = null;
let fenced = false;
for (const line of lines) {
  if (line.startsWith('```')) fenced = !fenced;
  const h = !fenced && /^(#{2,6}) (.+)$/.exec(line);
  if (h) {
    const depth = h[1].length;
    const number = /^(\d+)\. /.exec(h[2]);
    if (depth === 2) {
      page = number && { section: +number[1], depth: 2, title: h[2], body: [], anchors: [] };
      if (page) pages.push(page);
      continue;
    }
    if (page && depth === 3 && SPLIT.has(page.section)) {
      page = { section: page.section, depth: 3, title: h[2], body: [], anchors: [] };
      pages.push(page);
      continue;
    }
    if (page) {
      page.anchors.push(h[2]);
      page.body.push(`${'#'.repeat(depth - page.depth + 1)} ${h[2]}`);
      continue;
    }
  }
  if (page) page.body.push(line);
}

const found = new Set(pages.map((p) => p.section));
const grouped = GROUPS.flatMap(([, s]) => s);
for (const s of found) if (!grouped.includes(s)) throw new Error(`Section ${s} is not in a sidebar group`);
for (const s of grouped) if (!found.has(s)) throw new Error(`Section ${s} is missing from the guide`);

// 2. Map every heading in the guide to its new address.
const links = {};
const addLink = (slug, url) => {
  if (links[slug]) throw new Error(`Duplicate heading: ${slug}`);
  links[slug] = url;
};
for (const p of pages) {
  p.slug = slugify(p.title.replace(/^[\d.]+ /, ''));
  if (pages.some((q) => q !== p && q.slug === p.slug)) throw new Error(`Duplicate page: ${p.slug}`);
  p.url = `${base}/guide/${p.slug}/`;
  addLink(slugify(p.title), p.url);
  for (const a of p.anchors) addLink(slugify(a), `${p.url}#${slugify(a)}`);
}

// 3. Convert the Markdown of one page.
const usedTools = new Set();
const toolTag = (name) => (usedTools.add(name), `\n<mv-tool name="${name}"></mv-tool>\n`);

function convert(p) {
  const out = [];
  let mermaid = null;
  let aside = false;
  for (let line of p.body) {
    if (mermaid) {
      if (line.startsWith('```')) {
        out.push(`<pre class="mv-mermaid">${escapeHtml(mermaid.filter((l) => l.trim()).join('\n'))}</pre>`);
        mermaid = null;
      } else mermaid.push(line);
      continue;
    }
    if (line.startsWith('```mermaid')) { mermaid = []; continue; }
    if (line === '---' || line.startsWith('[↑ Back to contents]')) continue;

    const alert = /^> \[!(\w+)\]$/.exec(line);
    if (alert) {
      out.push(`:::${{ WARNING: 'caution', CAUTION: 'danger', TIP: 'tip' }[alert[1]] ?? 'note'}`);
      aside = true;
      continue;
    }
    if (aside) {
      if (line.startsWith('>')) { out.push(line.replace(/^> ?/, '')); continue; }
      out.push(':::');
      aside = false;
    }

    line = line
      .replace(/\]\(#([^)]+)\)/g, (_, slug) => {
        if (!links[slug]) throw new Error(`Broken link #${slug} on "${p.title}"`);
        return `](${links[slug]})`;
      })
      .replace(/\]\(images\//g, `](${base}/images/`)
      .replace(/`\[CONFIRM\]`/g, '<span class="mv-confirm" title="This item still needs checking before you rely on it">to confirm</span>');
    out.push(line);

    const figure = /^!\[.*\]\(.*\/images\/([\w-]+)\.svg\)$/.exec(line);
    for (const t of (figure && TOOL_AFTER_FIGURE[figure[1]]) || []) out.push(toolTag(t));
    for (const [start, t] of Object.entries(TOOL_AFTER_TEXT)) if (line.startsWith(start)) out.push(toolTag(t));
  }
  if (aside) out.push(':::');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

const docs = join(site, 'src/content/docs/guide');
const generated = join(site, 'src/generated');
for (const dir of [docs, generated]) { rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); }
cpSync(join(root, 'images'), join(site, 'public/images'), { recursive: true });

const editUrl = process.env.GITHUB_REPOSITORY
  ? `https://github.com/${process.env.GITHUB_REPOSITORY}/edit/main/${GUIDE}` : false;
for (const p of pages) {
  let body = convert(p);
  const children = p.depth === 2 && SPLIT.has(p.section) ? pages.filter((q) => q.section === p.section && q !== p) : [];
  if (children.length) body += `\n\n## In this section\n\n${children.map((c) => `- [${c.title}](${c.url})`).join('\n')}`;
  writeFileSync(join(docs, `${p.slug}.md`),
    `---\ntitle: ${JSON.stringify(p.title)}\neditUrl: ${JSON.stringify(editUrl)}\n---\n\n${body}\n`);
}
const expected = [...Object.values(TOOL_AFTER_FIGURE).flat(), ...Object.values(TOOL_AFTER_TEXT)];
const missing = expected.filter((t) => !usedTools.has(t));
if (missing.length) throw new Error(`No place found in the guide for: ${missing}`);

// 4. Sidebar.
const entry = (p) => ({ label: p.title, slug: `guide/${p.slug}` });
writeFileSync(join(generated, 'sidebar.json'), JSON.stringify([
  { label: 'Interactive tools', items: [
    { label: 'Technology selector', slug: 'tools/selector' },
    { label: 'Calculators', slug: 'tools/calculators' },
    { label: 'Compare technologies', slug: 'tools/compare' },
    { label: 'Simulators', slug: 'tools/simulators' },
    { label: 'Test yourself', slug: 'tools/quiz' },
  ] },
  ...GROUPS.map(([label, sections], i) => ({
    label, collapsed: i > 0, items: pages.filter((p) => sections.includes(p.section)).map(entry),
  })),
], null, 1));

// 5. Tables that feed the selector, the comparison tool and the glossary pop-ups.
function table(heading) {
  const start = lines.findIndex((l) => /^#+ /.test(l) && l.replace(/^#+ /, '') === heading);
  if (start < 0) throw new Error(`Heading not found: ${heading}`);
  let i = start + 1;
  while (!lines[i].startsWith('|')) { if (/^#+ /.test(lines[i])) throw new Error(`No table under ${heading}`); i++; }
  const rows = [];
  for (; lines[i].startsWith('|'); i++) rows.push(lines[i].replace(/^\||\|\s*$/g, '').split(/(?<!\\)\|/).map(plain));
  return { head: rows[0], rows: rows.slice(2) };
}
const data = {};
for (const [key, [label, heading]] of Object.entries(DATASETS)) {
  const t = table(heading);
  const col = t.head.indexOf('Technology');
  data[key] = { label, url: links[slugify(heading)], columns: t.head.filter((_, i) => i !== col),
    rows: t.rows.map((r) => ({ name: r[col], values: r.filter((_, i) => i !== col) })) };
}
const glossary = Object.fromEntries(table('19. Glossary and abbreviations').rows);
writeFileSync(join(generated, 'data.json'), JSON.stringify({ base, links, data, glossary }));
console.log(`${pages.length} pages, ${Object.keys(links).length} headings, ${Object.keys(glossary).length} glossary terms`);
