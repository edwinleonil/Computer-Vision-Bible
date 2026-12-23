import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { existsSync, readFileSync } from 'node:fs';

// On GitHub the owner and repository come from the workflow, so forks and renames just work.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'local/Computer-Vision-Bible').split('/');
const nav = new URL('./src/generated/sidebar.json', import.meta.url);
if (!existsSync(nav)) throw new Error('Run "npm run content" first.');

export default defineConfig({
  site: `https://${owner.toLowerCase()}.github.io`,
  base: `/${repo}/`,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Machine Vision Guide',
      description: 'Interactive guide to choosing machine vision, 3D sensing, AI and NDT technologies.',
      locales: { root: { label: 'English', lang: 'en-GB' } },
      customCss: ['./src/styles/custom.css'],
      components: { Head: './src/components/Head.astro' },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: JSON.parse(readFileSync(nav, 'utf8')),
    }),
  ],
});
