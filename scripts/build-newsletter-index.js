#!/usr/bin/env node
/* scripts/build-newsletter-index.js
 *
 * Writes public/blog/newsletter-index.json: a small list of every LIVE blog post (title, category, tags, excerpt,
 * link, cover) that the weekly email newsletter picks from. Runs right after build-blog.js on every build, and the
 * daily rebuild keeps it current as scheduled posts go live.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const BLOG = path.join(ROOT, 'public', 'blog');
const NOW = process.env.BLOG_NOW ? new Date(process.env.BLOG_NOW) : new Date();

const ctx = { console, Date };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(BLOG, 'posts.js'), 'utf8') + '\n;this.BLOG_POSTS = BLOG_POSTS;', ctx);
const dir = path.join(ROOT, 'content', 'blog');
if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
  }
}
const byId = new Map();
for (const p of ctx.BLOG_POSTS) byId.set(p.id, p); // later wins, same as the blog build

const posts = [...byId.values()]
  .filter((p) => p.id && p.category && p.title && new Date(p.publishAt) <= NOW)
  .sort((a, b) => new Date(b.publishAt) - new Date(a.publishAt))
  .map((p) => ({
    id: p.id, category: p.category, categoryLabel: p.categoryLabel || p.category, title: p.title,
    excerpt: String(p.excerpt || '').slice(0, 220), tags: (p.tags || []).slice(0, 12), readTime: p.readTime || 0,
    publishAt: p.publishAt, cover: fs.existsSync(path.join(BLOG, 'covers', `${p.id}.jpg`)) ? `covers/${p.id}.jpg` : null,
  }));

fs.writeFileSync(path.join(BLOG, 'newsletter-index.json'), JSON.stringify({ generated: NOW.toISOString(), posts }));
console.log(`newsletter-index.json: ${posts.length} live posts`);
