import { defineConfig, fontProviders } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import remarkCleanWix from './src/lib/remark-clean-wix.mjs';

// Old Wix paths → new sitemap (PLAN.md). Static pages by hand, posts from the
// `original_slug` each migrated post carries.
const pageRedirects = {
  '/poioi-eimaste': '/enosi/poioi-eimaste/',
  '/oi-anthrwpoi-mas': '/enosi/anthropoi/',
  '/oi-theseis-mas': '/enosi/theseis/',
  '/o-klados-mas': '/klados/',
  '/epaggelmatika-dikaiwmata': '/klados/epaggelmatika-dikaiomata/',
  '/nomothesia': '/klados/nomothesia/',
  '/blog': '/enimerosi/',
  '/anakoinwseis': '/enimerosi/anakoinoseis/',
  '/arthra-nea': '/enimerosi/arthra-nea/',
  '/dhmosieumata': '/enimerosi/dimosieumata/',
  '/gallery': '/pame-mouseio/',
  '/epikoinwnia': '/epikoinonia/',
  '/privacy': '/politiki-aporritou/',
};
const postRedirects = Object.fromEntries(
  readdirSync('./content/posts')
    .filter((f) => f.endsWith('.md'))
    .flatMap((f) => {
      const slug = readFileSync(`./content/posts/${f}`, 'utf8').match(/^original_slug:\s*"(.+)"\s*$/m)?.[1];
      const to = `/enimerosi/${f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '')}/`;
      return slug ? [[`/post/${slug}`, to]] : [];
    }),
);


// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: replace with the production domain once it is decided.
  // The staging build (GitHub Pages, .github/workflows/pages.yml) passes
  // SITE and BASE_PATH; scripts/rebase.mjs then prefixes the hand-written
  // root links. Local dev and the production build use neither.
  site: process.env.SITE || 'https://efa21.gr',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  redirects: { ...pageRedirects, ...postRedirects },
  fonts: [
    {
      // One geometric sans for everything — it echoes the logo's letterforms
      // and covers Greek. No serif faces on this site (client decision).
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['300 800'],
      styles: ['normal'],
      subsets: ['greek', 'latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      // /v2/ only (homepage proposal after mnbaq.org): a condensed display
      // face for the very large capitals. The client rules are relaxed there.
      provider: fontProviders.fontsource(),
      name: 'Fira Sans Extra Condensed',
      cssVariable: '--font-condensed',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['greek', 'latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
  ],
  markdown: {
    // Strips Wix-hosted images/links and crawler notes from migrated content.
    remarkPlugins: [remarkCleanWix],
  },
});
