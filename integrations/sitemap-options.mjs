import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// Blog tag pages are noindex, so they are left out of the sitemap.
const EXCLUDE = /\/blog\/tag\//;

// The source file behind a page, so its last commit can date the sitemap entry.
function sourceFile(pathname) {
  const route = pathname.replace(/^\/|\/$/g, '') || 'index';
  const post = route.match(/^blog\/([^/]+)$/);
  return [
    post && `src/content/blog/${post[1]}.md`,
    `src/pages/${route}.astro`,
    `src/pages/${route}/index.astro`,
  ].find((file) => file && existsSync(file));
}

// Needs the full Git history (fetch-depth: 0 in the deploy workflow).
function lastCommitDate(file) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

export default {
  filter: (page) => !EXCLUDE.test(page),
  serialize(item) {
    const file = sourceFile(new URL(item.url).pathname);
    const date = file && lastCommitDate(file);
    return date ? { ...item, lastmod: date } : item;
  },
};
