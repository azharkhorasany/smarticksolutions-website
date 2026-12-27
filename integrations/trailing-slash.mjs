// GitHub Pages serves each page at "/page/" and redirects "/page" to it. The sitemap and
// canonical tags already use the slash, so this adds it to internal links, redirect
// targets and structured data in the built HTML, to stop Google following a redirect.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// Adds "/" to a path unless it already has one or names a file (favicon.svg).
const slash = (path) => (/\/$|\.[a-z0-9]+$/i.test(path) ? path : `${path}/`);

export default function trailingSlashLinks(site) {
  const origin = site.replace(/\/$/, '');
  const rules = [
    // href="/about", href="https://site/about#team", content="0;url=/contact"
    new RegExp(`((?:href="|;url=)(?:${origin})?)(/[^"?#]*)`, 'g'),
    // JSON-LD: "item":"https://site/about"
    new RegExp(`("(?:item|url)":\\s*"${origin})(/[^"?#]*)`, 'g'),
  ];
  return {
    name: 'trailing-slash-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const file of await readdir(root, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const path = join(root, file);
          let html = await readFile(path, 'utf8');
          for (const rule of rules) html = html.replace(rule, (_, start, p) => start + slash(p));
          await writeFile(path, html);
        }
      },
    },
  };
}
