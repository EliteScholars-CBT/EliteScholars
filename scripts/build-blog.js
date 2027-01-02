#!/usr/bin/env node
/* scripts/build-blog.js
 *
 * Turns public/blog/posts.js (the single place you write posts) into real,
 * crawlable HTML so Google sees the article text without running any
 * JavaScript:
 *   - public/blog/<category>/<id>.html   one page per LIVE post (publishAt <= now)
 *   - public/blog/index.html             post list with real links
 *   - public/sitemap.xml, public/robots.txt
 *
 * Runs automatically before every build (npm run build). Posts dated in the
 * future are NOT published or listed until a build happens on/after their date
 * (the daily cron triggers that rebuild; see api/cron).
 *
 * Page markup is produced by the SAME renderer the blog already used
 * (_render-post.js / _blog-render.js), run here instead of in the browser.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const Fig = require('./blog-figures.js');
const BL = require('./blog-links.js');

const ROOT = path.join(__dirname, '..');
const BLOG = path.join(ROOT, 'public', 'blog');
const SITE = process.env.SITE_URL || 'https://elitescholars.site';
// Link-preview picture: the post's own cover (pre-made JPG in public/blog/covers), else the branded site picture.
const ogCover = (id) => (fs.existsSync(path.join(__dirname, '..', 'public', 'blog', 'covers', `${id}.jpg`)) ? `${SITE}/blog/covers/${id}.jpg` : `${SITE}/og-image.jpg`);
const NOW = process.env.BLOG_NOW ? new Date(process.env.BLOG_NOW) : new Date();

const read = (f) => fs.readFileSync(path.join(BLOG, f), 'utf8');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ── Load posts + engine in a sandbox ─────────────────────────────────────────
function sandbox(extra) {
  const ctx = { console, Date, ...extra };
  ctx.window = ctx;
  vm.createContext(ctx);
  return ctx;
}
const base = sandbox({});
vm.runInContext(read('posts.js') + '\n;this.BLOG_POSTS = BLOG_POSTS;', base);
// Extra posts and rewrites live in content/blog/*.js as  BLOG_POSTS.push({...}, {...});
// A post with the same id as an earlier one REPLACES it (this is how old posts get expanded).
const CONTENT_DIR = path.join(ROOT, 'content', 'blog');
if (fs.existsSync(CONTENT_DIR)) {
  for (const f of fs.readdirSync(CONTENT_DIR).filter((x) => x.endsWith('.js')).sort()) {
    try { vm.runInContext(fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8'), base, { filename: f }); }
    catch (e) { throw new Error(`content/blog/${f}: ${e.message}`); }
  }
  const byId = new Map();
  for (const p of base.BLOG_POSTS) byId.set(p.id, p); // later wins
  base.BLOG_POSTS.splice(0, base.BLOG_POSTS.length, ...byId.values());
}
vm.runInContext(read('_blog-engine.js'), base);
const POSTS = base.BLOG_POSTS;
const Engine = base.BlogEngine;
Engine.isLive = (p) => new Date(p.publishAt) <= NOW; // honour the build clock

const live = POSTS.filter(Engine.isLive).sort((a, b) => new Date(b.publishAt) - new Date(a.publishAt));
// Turn shortcodes into designed illustrations, add a table of contents and the FAQ block.
for (const p of POSTS) {
  if (typeof p.content !== 'string') continue;
  try { p.content = Fig.addToc(Fig.expandShortcodes(p.content, p.category)); } catch (e) { throw new Error(`Post ${p.id}: ${e.message}`); }
  p.faqHtml = Fig.faqHtml(p.faq);
  p.coverUrl = `covers/${p.id}.svg`;
}
// Internal linking: practise label, related posts and in-text links (live posts only).
let inlineLinkCount = 0;
for (const p of live) {
  const subj = BL.subjectOf(p);
  const EXAM = { jamb: 'JAMB', waec: 'WAEC', neco: 'NECO', gst: 'GST' };
  p.practiseLabel = subj ? BL.SUBJECTS[subj].label : (EXAM[p.category] || '');
  p.relatedIds = BL.relatedFor(p, live);
  inlineLinkCount += BL.addInlineLinks(p, live);
}
const seen = new Set();
for (const p of POSTS) {
  if (!p.id || !p.category || !p.content) throw new Error(`Post missing id/category/content: ${p.id}`);
  if (seen.has(p.id)) throw new Error(`Duplicate post id: ${p.id}`);
  seen.add(p.id);
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`Bad post id (use lowercase letters, numbers, hyphens): ${p.id}`);
}

const postUrl = (p) => `${SITE}/blog/${p.category}/${p.id}.html`;

// ── Render a post body with the existing browser renderer ────────────────────
function renderPostBody(post) {
  const root = { innerHTML: '' };
  const ctx = sandbox({
    BLOG_POSTS: live, BlogEngine: Engine,
    location: { pathname: `/blog/${post.category}/${post.id}.html`, href: postUrl(post) },
    document: { getElementById: () => root },
  });
  ctx.window.location = ctx.location;
  vm.runInContext(read('_render-post.js'), ctx);
  return root.innerHTML;
}

const topbar = (up) => `<nav class="blog-topbar">
  <a href="${up}../" class="blog-topbar-logo">
    <img src="${up}elite-scholars-logo.png" alt="EliteScholars" width="32" height="32" style="border-radius:50%;object-fit:cover;border:2px solid rgba(255, 197, 61,0.5);" />
    EliteScholars
  </a>
  <div class="blog-topbar-nav">
    <a href="${up}../">App</a>
    <a href="${up}index.html">Blog</a>
    <a href="${up}../" class="blog-topbar-cta">Practice Free →</a>
  </div>
</nav>`;

const footer = (up) => `<footer class="blog-footer">
  <div class="blog-footer-links">
    <a href="${up}../">Home</a>
    <a href="${up}index.html">Blog</a>
    <a href="/app/privacy">Privacy</a>
    <a href="/app/terms">Terms</a>
    <a href="/app/privacy#ads">Advertising policy</a>
  </div>
  <div>© ${NOW.getFullYear()} EliteScholars. Free exam prep for every Nigerian student.</div>
</footer>`;

const pageScript = `<script>
(function(){
  var bar=document.getElementById('blog-progress-bar'), btn=document.getElementById('back-top');
  window.addEventListener('scroll',function(){
    var el=document.documentElement, max=el.scrollHeight-el.clientHeight;
    if(bar&&max>0) bar.style.width=Math.min((el.scrollTop/max)*100,100)+'%';
    if(btn){ if(el.scrollTop>400) btn.classList.add('visible'); else btn.classList.remove('visible'); }
  },{passive:true});
})();
</script>`;

function postPage(post) {
  const seo = post.seo || {};
  const title = seo.title || post.title;
  const desc = seo.description || post.excerpt;
  const url = postUrl(post);
  const body = renderPostBody(post);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: desc,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'EliteScholars', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/android-chrome-512x512.png` } },
    datePublished: new Date(post.publishAt).toISOString(),
    dateModified: new Date(post.updatedAt || post.publishAt).toISOString(),
    mainEntityOfPage: url,
    image: `${SITE}/android-chrome-512x512.png`,
    keywords: seo.keywords || (post.tags || []).join(', '),
  };
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'EliteScholars', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };
  const small = { id: post.id, title: post.title, category: post.category, author: post.author, readTime: post.readTime };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)} | EliteScholars</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="keywords" content="${esc(seo.keywords || (post.tags || []).join(', '))}" />
  <meta name="author" content="${esc(post.author)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="EliteScholars" />
  <meta property="og:image" content="${ogCover(post.id)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="article:published_time" content="${new Date(post.publishAt).toISOString()}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${ogCover(post.id)}" />
  <meta name="theme-color" content="#7C3AED" />
  <link rel="canonical" href="${url}" />
  <link rel="icon" href="../../favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../blog-style.css" />
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>
  ${Fig.faqLd(post.faq) ? `<script type="application/ld+json">${JSON.stringify(Fig.faqLd(post.faq))}</script>` : ''}
</head>
<body>
<div id="blog-progress-bar"></div>
${topbar('../')}
<div id="post-root">${body}</div>
<button class="blog-back-top" id="back-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
${footer('../')}
<script>window.__BLOG_POST=${JSON.stringify(small)};</script>
<script src="../_blog-analytics.js" defer></script>
<script src="../ads-config.js"></script>
<script src="../_blog-ads.js" defer></script>
${pageScript}
</body>
</html>
`;
}

const CARD_SVGS = {
  jamb: '<svg width="100%" height="100%" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#EDE9FE"/><rect x="40" y="32" width="180" height="16" rx="8" fill="#C4B5FD"/><rect x="40" y="58" width="140" height="10" rx="5" fill="#DDD6FE"/><rect x="40" y="76" width="160" height="10" rx="5" fill="#DDD6FE"/><rect x="40" y="94" width="120" height="10" rx="5" fill="#DDD6FE"/><circle cx="256" cy="130" r="32" fill="#8B5CF6"/><text x="256" y="138" text-anchor="middle" fill="#fff" font-size="22" font-weight="900" font-family="sans-serif">J</text></svg>',
  'study-tips': '<svg width="100%" height="100%" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#DBEAFE"/><rect x="80" y="20" width="160" height="140" rx="12" fill="#BFDBFE"/><rect x="100" y="40" width="120" height="10" rx="5" fill="#1D4ED8"/><rect x="100" y="58" width="90" height="8" rx="4" fill="#93C5FD"/><rect x="100" y="72" width="100" height="8" rx="4" fill="#93C5FD"/><rect x="100" y="86" width="80" height="8" rx="4" fill="#93C5FD"/><circle cx="228" cy="148" r="26" fill="#1D4ED8"/><text x="228" y="156" text-anchor="middle" fill="#fff" font-size="16" font-weight="900" font-family="sans-serif">✓</text></svg>',
};
const cardSvg = (cat) => {
  if (CARD_SVGS[cat]) return CARD_SVGS[cat];
  const c = Engine.getCategoryStyle(cat);
  return `<svg width="100%" height="100%" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="${c.bg}"/><rect x="40" y="32" width="180" height="16" rx="8" fill="${c.color}" opacity=".35"/><rect x="40" y="58" width="140" height="10" rx="5" fill="${c.color}" opacity=".2"/><rect x="40" y="76" width="160" height="10" rx="5" fill="${c.color}" opacity=".2"/><circle cx="256" cy="130" r="32" fill="${c.color}"/><text x="256" y="138" text-anchor="middle" fill="#fff" font-size="20" font-weight="900" font-family="sans-serif">${esc(c.label.slice(0, 1))}</text></svg>`;
};


// "Browse by topic" block: category boxes and subject chips with live counts (real links Google can follow).
const CAT_ORDER = ['jamb', 'waec', 'neco', 'gst', 'lessons', 'study-tips', 'career'];
const CAT_HUB = { jamb: 'JAMB', waec: 'WAEC', neco: 'NECO', gst: 'GST & University', lessons: 'Lessons', 'study-tips': 'Study tips', career: 'Career' };
const catCounts = {};
for (const p of live) catCounts[p.category] = (catCounts[p.category] || 0) + 1;
const subjCounts = {};
for (const p of live) { const k = BL.subjectOf(p); if (k) subjCounts[k] = (subjCounts[k] || 0) + 1; }
const hubCats = CAT_ORDER.filter((c) => catCounts[c] >= 2);
const hubSubjects = BL.SUBJECT_ORDER.filter((k) => subjCounts[k] >= 2).sort((a, b) => subjCounts[b] - subjCounts[a]);
const TOPIC_CSS = `<style>.blog-topics{max-width:1100px;margin:-28px auto 8px;padding:0 20px;position:relative;z-index:5}.blog-topics-in{background:#fff;border-radius:20px;box-shadow:0 10px 40px rgba(60,20,130,.18);padding:22px 24px}.blog-topics-h{font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#7c3aed;margin-bottom:14px}.blog-topics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.blog-topic-card{text-decoration:none;border-radius:14px;padding:14px 16px;display:block;transition:transform .15s}.blog-topic-card:hover{transform:translateY(-2px)}.blog-topic-card b{display:block;font-size:16px}.blog-topic-card span{font-size:12px;color:#555}.blog-topic-card.on{outline:3px solid #7c3aed}.blog-topics-subj{margin-top:16px;padding-top:14px;border-top:1px solid #eee;display:flex;gap:8px;flex-wrap:wrap;align-items:center}.blog-topics-subj>span{font-size:12px;font-weight:700;color:#777;margin-right:4px}.blog-topics-subj a{text-decoration:none;font-size:13px;font-weight:600;padding:6px 14px;border-radius:20px;background:#f3f0ff;color:#5b21b6}.blog-topics-subj a.on{background:#5b21b6;color:#fff}.blog-inline-link{color:#6d28d9;font-weight:600;text-decoration:underline;text-underline-offset:2px}@media(max-width:600px){.blog-topics{margin-top:-18px;padding:0 12px}.blog-topics-in{padding:16px}}</style>`;
function topicsBlock(active, up) {
  if (!hubCats.length) return '';
  const cards = hubCats.map((c) => { const cs = Engine.getCategoryStyle(c); return `<a class="blog-topic-card${active === c ? ' on' : ''}" href="${up === './' ? '' : up}${c}/index.html" style="background:${cs.bg}"><b style="color:${cs.color}">${esc(CAT_HUB[c] || cs.label)}</b><span>${catCounts[c]} articles</span></a>`; }).join('');
  const chips = hubSubjects.map((k) => `<a class="${active === k ? 'on' : ''}" href="${up === './' ? '' : up}topic/${k}.html">${esc(BL.SUBJECTS[k].label)}</a>`).join('');
  return `${TOPIC_CSS}<div class="blog-topics"><div class="blog-topics-in"><div class="blog-topics-h">Browse by topic</div><div class="blog-topics-grid">${cards}</div>${chips ? `<div class="blog-topics-subj"><span>Subjects</span>${chips}</div>` : ''}</div></div>`;
}

function listPage(o) {
  const up = o.up || './';
  const cards = o.posts.map((post) => {
    const cs = Engine.getCategoryStyle(post.category);
    return `<a href="${o.up || ''}${post.category}/${post.id}.html" class="blog-card">
<div class="blog-card-img"><img src="${o.up || ''}covers/${post.id}.svg" data-cover-for="${post.id}" alt="" width="1200" height="630" loading="lazy" decoding="async" /></div>
<div class="blog-card-body">
<span class="blog-card-cat" style="background:${cs.bg};color:${cs.color}">${esc(cs.label)}</span>
<h2 class="blog-card-title">${esc(post.title)}</h2>
<p class="blog-card-excerpt">${esc(post.excerpt)}</p>
<div class="blog-card-footer">
<div class="blog-card-author"><div class="blog-card-avatar">${Engine.getAvatar(post.authorAvatar)}</div><span class="blog-card-author-name">${esc(post.author)}</span></div>
<div class="blog-card-meta"><span>${Engine.formatDate(post.publishAt)}</span><span>${post.readTime} min</span></div>
</div></div></a>`;
  });
  // full-width in-feed ad slots after the 3rd and 9th card (never before content)
  const feedAd = (n, house) => `<div class="blog-feed-ad">${Engine.adSlot(n, house)}</div>`;
  if (cards.length > 3) cards.splice(3, 0, feedAd('feed', 'premium'));
  if (cards.length > 10) cards.splice(10, 0, feedAd('feed-2', 'whatsapp'));
  const cardsHtml = cards.join('\n') || '<div style="padding:60px 0;text-align:center;color:#9CA3AF;grid-column:1/-1;">No posts published yet. Check back soon!</div>';

  // Keep the existing sidebar/hero from the current index.html where possible.
  const side = `<div class="blog-index-sidebar-col">
    ${Engine.adSlot('side-1')}
    ${Engine.adSlot('side-2', 'premium')}
    ${Engine.adSlot('side-3', 'partner')}
    ${Engine.adSlot('side-4')}
  </div>
</div>
${footer(up)}`;
  const itemList = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: o.name, url: o.url,
    hasPart: o.posts.slice(0, 50).map((p) => ({ '@type': 'Article', headline: p.title, url: postUrl(p), datePublished: new Date(p.publishAt).toISOString() })),
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${o.url}" />
  <meta property="og:title" content="${esc(o.title)}" />
  <meta property="og:description" content="${esc(o.desc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${o.url}" />
  <meta property="og:image" content="${SITE}/og/og-blog.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${SITE}/og/og-blog.jpg" />
  <meta name="theme-color" content="#7C3AED" />
  <link rel="icon" href="${up}../favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${up}blog-style.css" />
  <script type="application/ld+json">${JSON.stringify(itemList)}</script>
</head>
<body>
<div id="blog-progress-bar"></div>
${topbar(up)}
<div class="blog-index-hero">
  <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:rgba(255,255,255,0.5);margin-bottom:12px;">${esc(o.eyebrow)}</div>
  <h1 class="blog-index-title">${esc(o.h1)}</h1>
  <p class="blog-index-sub">${esc(o.sub)}</p>
</div>
${topicsBlock(o.active, up)}
<div class="blog-index-main">
  <div class="blog-index-posts-col">
    <div class="blog-index-grid" id="blog-grid">
${cardsHtml}
    </div>
  </div>
  ${side}
<script src="${up}ads-config.js"></script>
<script src="${up}_blog-ads.js" defer></script>
${pageScript}
</body>
</html>
`;
}


const indexPage = () => listPage({
  up: './', posts: live, active: '', url: `${SITE}/blog/`, name: 'EliteScholars Blog',
  title: 'EliteScholars Blog: JAMB, WAEC, GST & Study Tips for Nigerian Students',
  desc: 'Free study guides for JAMB, WAEC, NECO and GST: solved examples, exam strategies, study tips and career advice written for Nigerian students.',
  eyebrow: 'EliteScholars Blog', h1: 'Built for the Student Who Refuses to Fail',
  sub: 'Free study guides with solved examples, exam strategies and study tips for Nigerian students preparing for JAMB, WAEC, NECO and university.',
});

// ── Write everything ─────────────────────────────────────────────────────────
// Clear previously generated post pages (category folders only), then rewrite.
const cats = new Set(POSTS.map((p) => p.category));
for (const c of cats) {
  const dir = path.join(BLOG, c);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith('.html')) fs.unlinkSync(path.join(dir, f));
  fs.mkdirSync(dir, { recursive: true });
}
for (const p of live) fs.writeFileSync(path.join(BLOG, p.category, `${p.id}.html`), postPage(p));
fs.writeFileSync(path.join(BLOG, 'index.html'), indexPage());
// Topic hubs: /blog/<category>/index.html and /blog/topic/<subject>.html
const HUBS = [];
const CAT_DESC = {
  jamb: 'JAMB and UTME study guides: subject tips, past-question strategy, CBT advice and admission help for Nigerian candidates.',
  waec: 'WAEC study guides: subject-by-subject preparation, essay and practical tips, and exam strategy for Nigerian students.',
  neco: 'NECO study guides: grading, past-question practice and subject tips for Nigerian SS3 students.',
  gst: 'GST and university study guides: semester exam prep, CGPA, study skills and campus life for Nigerian students.',
  lessons: 'Solved lessons for WAEC, NECO and JAMB: Mathematics, English, Physics, Chemistry, Biology, Economics, Government and more.',
  'study-tips': 'Study tips for Nigerian students: timetables, active recall, memory techniques and beating exam stress.',
  career: 'Career and life-skills guides for Nigerian students and graduates: CVs, interviews, money and first jobs.',
};
for (const c of hubCats) {
  const posts = live.filter((p) => p.category === c);
  const label = CAT_HUB[c] || c;
  fs.writeFileSync(path.join(BLOG, c, 'index.html'), listPage({
    up: '../', posts, active: c, url: `${SITE}/blog/${c}/`, name: `${label} articles`,
    title: `${label} Study Guides and Tips | EliteScholars Blog`, desc: CAT_DESC[c] || `${label} articles from the EliteScholars blog.`,
    eyebrow: 'EliteScholars Blog', h1: `${label} articles`, sub: CAT_DESC[c] || '',
  }));
  HUBS.push({ loc: `${SITE}/blog/${c}/` });
}
const TOPIC_DIR = path.join(BLOG, 'topic');
fs.mkdirSync(TOPIC_DIR, { recursive: true });
for (const f of fs.readdirSync(TOPIC_DIR)) if (f.endsWith('.html')) fs.unlinkSync(path.join(TOPIC_DIR, f));
for (const k of hubSubjects) {
  const posts = live.filter((p) => BL.subjectOf(p) === k);
  const S = BL.SUBJECTS[k];
  const desc = `${S.label} lessons and exam tips for WAEC, NECO and JAMB: solved examples and clear explanations written for Nigerian students.`;
  fs.writeFileSync(path.join(TOPIC_DIR, `${k}.html`), listPage({
    up: '../', posts, active: k, url: `${SITE}/blog/topic/${k}.html`, name: `${S.label} articles`,
    title: `${S.hub}: Lessons and Tips | EliteScholars`, desc, eyebrow: 'EliteScholars Blog', h1: S.hub, sub: desc,
  }));
  HUBS.push({ loc: `${SITE}/blog/topic/${k}.html` });
}


// Cover images (designed SVGs). Rebuilt every time so they always match the post.
const COVERS = path.join(BLOG, 'covers');
fs.mkdirSync(COVERS, { recursive: true });
for (const f of fs.readdirSync(COVERS)) if (f.endsWith('.svg')) fs.unlinkSync(path.join(COVERS, f));
for (const p of POSTS) fs.writeFileSync(path.join(COVERS, `${p.id}.svg`), Fig.coverSvg(p));
// List for Admin → Blog (cover uploads): every post, live or scheduled.
fs.writeFileSync(path.join(BLOG, 'posts-index.json'), JSON.stringify(POSTS.map((p) => ({ id: p.id, title: p.title, category: p.category, publishAt: p.publishAt, live: Engine.isLive(p) }))));

// Small feed for the landing page's blog cards (latest 8).
fs.writeFileSync(path.join(BLOG, 'latest.json'), JSON.stringify(live.slice(0, 8).map((p) => ({
  id: p.id, title: p.title, excerpt: p.excerpt, category: p.category, readTime: p.readTime, cover: `/blog/covers/${p.id}.svg`, url: `/blog/${p.category}/${p.id}.html`,
}))));

const day = (d) => new Date(d).toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE}/`, lastmod: day(NOW), pr: '1.0' },
  { loc: `${SITE}/about`, lastmod: day(NOW), pr: '0.7' },
  { loc: `${SITE}/school`, lastmod: day(NOW), pr: '0.8' },
  { loc: `${SITE}/centre`, lastmod: day(NOW), pr: '0.8' },
  { loc: `${SITE}/school-portal`, lastmod: day(NOW), pr: '0.6' },
  { loc: `${SITE}/market`, lastmod: day(NOW), pr: '0.7' },
  { loc: `${SITE}/merchants`, lastmod: day(NOW), pr: '0.6' },
  { loc: `${SITE}/shop`, lastmod: day(NOW), pr: '0.7' },
  { loc: `${SITE}/contact`, lastmod: day(NOW), pr: '0.6' },
  { loc: `${SITE}/terms`, lastmod: day(NOW), pr: '0.3' },
  { loc: `${SITE}/privacy`, lastmod: day(NOW), pr: '0.3' },
  { loc: `${SITE}/blog/`, lastmod: live[0] ? day(live[0].publishAt) : day(NOW), pr: '0.9' },
  ...HUBS.map((h) => ({ loc: h.loc, lastmod: day(live[0] ? live[0].publishAt : NOW), pr: '0.7' })),
  ...live.map((p) => ({ loc: postUrl(p), lastmod: day(p.updatedAt || p.publishAt), pr: '0.8' })),
];
fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.pr}</priority></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'public', 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /partner\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`[blog] ${live.length} live post(s), ${POSTS.length - live.length} scheduled, ${inlineLinkCount} in-text links, ${HUBS.length} topic hubs. sitemap + robots written.`);
