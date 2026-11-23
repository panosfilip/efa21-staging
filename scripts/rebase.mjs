// Staging only: prefix root-relative URLs in the built site with BASE_PATH
// (e.g. /efa21-staging/) so it works from a GitHub Pages project subpath.
// Astro already prefixes its own assets when `base` is set; this catches the
// links written by hand (nav, post hrefs, Markdown content, redirect pages).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
if (base === '/') process.exit(0);
const prefix = base.slice(0, -1); // "/efa21-staging"
const skip = `(?!/|${prefix.slice(1)}/)`; // not protocol-relative, not already prefixed

const html = [
  // href="/x", src='/x', action, poster, data-*
  [new RegExp(`(\\s(?:href|src|action|poster|data-[\\w-]+)=["'])/${skip}`, 'g'), `$1${prefix}/`],
  // every candidate in a srcset
  [/(\ssrcset=")([^"]*)"/g, (_, attr, list) => `${attr}${list.replace(new RegExp(`(^|,\\s*)/${skip}`, 'g'), `$1${prefix}/`)}"`],
  // <meta http-equiv="refresh" content="0;url=/x/">
  [new RegExp(`(url=)/${skip}`, 'g'), `$1${prefix}/`],
];
const css = [[new RegExp(`(url\\(\\s*["']?)/${skip}`, 'g'), `$1${prefix}/`]];

let changed = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|css)$/.test(name)) {
      const src = readFileSync(p, 'utf8');
      let out = src;
      for (const [re, to] of name.endsWith('.css') ? css : [...html, ...css]) out = out.replace(re, to);
      if (out !== src) (writeFileSync(p, out), changed++);
    }
  }
};
walk('dist');
console.log(`rebase: prefixed root URLs with ${prefix} in ${changed} files`);
