// Weekly newsletter: three blog posts picked for each student, sent on Sundays at 5pm Lagos (with a Monday 5pm catch-up).
//
// Who: every student who is NOT a partner, has not unsubscribed, is not suspended and has a real inbox.
// What: 3 posts from the live blog (public/blog/newsletter-index.json, rebuilt with every deploy and daily).
//   Two are matched to the student's exam(s) / student type; the third is a study-tips or career read for variety.
//   A student never gets the same post twice. If there is nothing new for them, they simply get no email that week.
// Limits: at most WEEKLY_CAP emails per run, and one newsletter per student per week (week starts Sunday, Lagos time).
//
// Logged in `events`: digest_sent {posts:[ids]}, digest_click {post}. No extra table needed.
import crypto from "crypto";
import { Resend } from "resend";
import { getSupabase, supabaseEnabled } from "./supabase.js";
import { layout, esc } from "./emailTemplates.js";
import { unsubUrl } from "./emailNudges.js";

const SITE = (process.env.SITE_URL || process.env.APP_ORIGIN || "https://elitescholars.site").replace(/\/$/, "");
const DAY = 86400000, H = 3600000;
const WEEKLY_CAP = 50;            // most newsletters per run. A Monday catch-up sends the rest, so a big list never eats the whole daily email quota
const PER_EMAIL = 3;
const HISTORY_DAYS = 180;

const secret = () => process.env.SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
export const digestToken = (email, post) => crypto.createHmac("sha256", secret()).update(`digest:${email}:${post}`).digest("hex").slice(0, 24);
export const digestUrl = (email, post, cat) => `${SITE}/api/data?route=mail/nudge&op=dg&e=${encodeURIComponent(email)}&p=${encodeURIComponent(post)}&c=${encodeURIComponent(cat)}&t=${digestToken(email, post)}`;

const lc = (s) => String(s || "").toLowerCase();
const hash01 = (s) => parseInt(crypto.createHash("md5").update(s).digest("hex").slice(0, 6), 16) / 0xffffff;

// Lagos week (starts Sunday). Returns when this week began (UTC ISO), and today's weekday in Lagos (0 = Sunday).
export function lagosWeek(now = Date.now()) {
  const l = now + H, day0 = Math.floor(l / DAY) * DAY, dow = new Date(l).getUTCDay();
  return { dow, startIso: new Date(day0 - dow * DAY - H).toISOString(), key: new Date(day0 - dow * DAY).toISOString().slice(0, 10) };
}

export async function loadIndex() {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 9000);
    const r = await fetch(`${SITE}/blog/newsletter-index.json`, { signal: ctl.signal }); clearTimeout(t);
    if (!r.ok) return [];
    const j = await r.json();
    const now = Date.now();
    return (j.posts || []).filter((p) => p && p.id && new Date(p.publishAt).getTime() <= now);
  } catch { return []; }
}

const EXAM_WORDS = { jamb: ["jamb", "utme"], waec: ["waec", "wassce", "ssce"], neco: ["neco"], gst: ["gst"], postutme: ["post utme", "post-utme", "postutme", "admission"] };
const EXAM_LABEL = { jamb: "JAMB", waec: "WAEC", neco: "NECO", gst: "GST", postutme: "Post-UTME" };

// How well a post fits a student. exams: ["jamb","waec"...], type: senior_school | aspirant | university | ...
export function scorePost(post, exams, type, seed) {
  let s = 0;
  const hay = lc(`${post.title} ${(post.tags || []).join(" ")}`);
  for (const e of exams) {
    if (post.category === e) s += 6;
    if ((EXAM_WORDS[e] || []).some((w) => hay.includes(w))) s += 3;
  }
  if (type === "university") { if (post.category === "gst") s += 4; if (post.category === "career") s += 3; if (/cgpa|university|undergraduate|campus/.test(hay)) s += 2; }
  else if (type === "aspirant") { if (["jamb", "waec"].includes(post.category)) s += 2; if (/admission|post.?utme|university/.test(hay)) s += 1; }
  else if (type === "senior_school") { if (["waec", "neco"].includes(post.category)) s += 2; }
  if (post.category === "study-tips") s += 1;
  if (post.category === "career") s += 0.5;
  if (Date.now() - new Date(post.publishAt).getTime() < 28 * DAY) s += 0.5; // a little love for fresh posts
  return s + hash01(seed + post.id); // 0..1 jitter: ties rotate week to week
}

// Two matched posts + one study-tips/career read, none already sent to this student.
export function pickPosts(posts, student, sentIds, weekKey) {
  const exams = (Array.isArray(student.selected_exams) ? student.selected_exams : []).map((x) => lc(typeof x === "string" ? x : x && (x.id || x.name))).filter((x) => EXAM_WORDS[x]);
  const seed = `${weekKey}:${student.email}`;
  const fresh = posts.filter((p) => !sentIds.has(p.id) && p.category !== "lessons");
  const lessons = posts.filter((p) => !sentIds.has(p.id) && p.category === "lessons");
  const ranked = [...fresh, ...lessons].map((p) => ({ p, s: scorePost(p, exams, student.student_type, seed) })).sort((a, b) => b.s - a.s);
  const chosen = [];
  for (const r of ranked) { if (chosen.length >= PER_EMAIL - 1) break; if (!["study-tips", "career"].includes(r.p.category) || r.s >= 3) chosen.push(r.p); }
  const general = ranked.filter((r) => ["study-tips", "career"].includes(r.p.category) && !chosen.includes(r.p));
  const prefer = general.find((r) => !chosen.some((c) => c.category === r.p.category)) || general[0];
  if (prefer) chosen.push(prefer.p);
  for (const r of ranked) { if (chosen.length >= PER_EMAIL) break; if (!chosen.includes(r.p)) chosen.push(r.p); }
  return { posts: chosen.slice(0, PER_EMAIL), exams };
}

const card = (post, email) => {
  const url = digestUrl(email, post.id, post.category);
  const img = post.cover ? `<a href="${esc(url)}"><img src="${esc(`${SITE}/blog/${post.cover}`)}" alt="" width="496" style="display:block;width:100%;max-width:496px;height:auto;border-radius:12px;margin:0 0 10px"></a>` : "";
  return `<div style="margin:0 0 22px;padding:0 0 22px;border-bottom:1px solid #ece7fb">${img}<div style="font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#7c3aed;margin:0 0 4px">${esc(post.categoryLabel || post.category)}${post.readTime ? ` &middot; ${Number(post.readTime)} min read` : ""}</div><a href="${esc(url)}" style="display:block;color:#1a1433;text-decoration:none;font-weight:800;font-size:17px;line-height:1.35;margin:0 0 6px">${esc(post.title)}</a>${post.excerpt ? `<div style="color:#4b4470;font-size:14px;line-height:1.6;margin:0 0 8px">${esc(post.excerpt)}</div>` : ""}<a href="${esc(url)}" style="color:#7c3aed;font-weight:800;font-size:14px;text-decoration:none">Read the article &rarr;</a></div>`;
};

export function buildDigest(student, posts, exams, email) {
  const name = String(student.first_name || student.username || "there").trim().split(/\s+/)[0] || "there";
  const focus = exams[0] ? EXAM_LABEL[exams[0]] : "";
  const html = layout({
    preheader: `${posts.length} reads picked for you${focus ? `, starting with ${focus}` : ""}.`, emoji: "📰", heading: "Your weekly reads",
    body: `<p style="margin:0 0 18px">Hey ${esc(name)}, here are ${posts.length} articles picked for you this week${focus ? `, with a focus on ${esc(focus)}` : ""}. Each one takes just a few minutes.</p>${posts.map((p) => card(p, email)).join("")}`,
    cta: { label: "See all articles", url: `${SITE}/blog/` },
    note: `You get this note on Sundays because you have an EliteScholars account. <a href="${unsubUrl(email)}" style="color:#7c3aed">Stop these emails</a> any time.`,
  });
  return { subject: focus ? `${name}, 3 reads to help you with ${focus} this week` : `${name}, 3 reads for your week`, html };
}

async function all(sb, table, cols, build) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    let q = sb.from(table).select(cols).range(from, from + 999);
    if (build) q = build(q);
    const { data } = await q;
    if (!data || !data.length) break;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

// auto: only on Sunday (and Monday catch-up). force: send now whatever the day (admin button). dryRun: count only.
export async function runWeeklyDigest({ force = false, dryRun = false } = {}) {
  const out = { type: "weekly_digest", due: 0, sent: 0, failed: 0, waiting: 0 };
  if (!supabaseEnabled()) return { ...out, skipped: "no database" };
  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) return { ...out, skipped: "email not set up (RESEND_API_KEY / FROM_EMAIL)" };
  const wk = lagosWeek();
  if (!force && wk.dow !== 0 && wk.dow !== 1) return { ...out, skipped: "not Sunday" };
  const sb = getSupabase();
  const posts = await loadIndex();
  if (posts.length < PER_EMAIL) return { ...out, skipped: "the blog list is not published yet (it appears after the next site deploy)" };

  const since = new Date(Date.now() - HISTORY_DAYS * DAY).toISOString();
  const [students, partners, optouts, history] = await Promise.all([
    all(sb, "profiles", "email,first_name,username,student_type,selected_exams,suspended"),
    all(sb, "partners", "email"),
    all(sb, "email_optouts", "email"),
    all(sb, "events", "email,payload,created_at", (q) => q.eq("type", "digest_sent").gte("created_at", since)),
  ]);
  const skip = new Set([...partners, ...optouts].map((r) => lc(r.email)));
  const sentBy = new Map(); const thisWeek = new Set();
  for (const h of history) {
    const e = lc(h.email); if (!e) continue;
    if (!sentBy.has(e)) sentBy.set(e, new Set());
    for (const id of (h.payload && h.payload.posts) || []) sentBy.get(e).add(id);
    if (h.created_at >= wk.startIso) thisWeek.add(e);
  }

  const due = [];
  for (const u of students) {
    const e = lc(u.email);
    if (!e || !e.includes("@") || skip.has(e) || u.suspended || e.endsWith("@students.elitescholars.site") || thisWeek.has(e)) continue;
    const pick = pickPosts(posts, u, sentBy.get(e) || new Set(), wk.key);
    if (pick.posts.length < PER_EMAIL) continue; // nothing new for them: skip rather than repeat
    due.push({ u, e, ...pick });
  }
  out.due = due.length;
  const batch = due.slice(0, WEEKLY_CAP);
  out.waiting = due.length - batch.length;
  if (dryRun || !batch.length) return out;

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = `EliteScholars <${process.env.FROM_EMAIL}>`;
  const msgs = batch.map(({ u, e, posts: ps, exams }) => { const m = buildDigest(u, ps, exams, e); return { from, to: e, subject: m.subject, html: m.html, headers: { "List-Unsubscribe": `<${unsubUrl(e)}>` } }; });
  let ok = false;
  try { const r = await resend.batch.send(msgs); ok = !(r && r.error); if (!ok) console.warn("[digest]", r.error?.message); } catch (err) { console.warn("[digest]", err?.message); }
  if (!ok) { out.failed = batch.length; return out; }
  try { await sb.from("events").insert(batch.map(({ e, posts: ps }) => ({ type: "digest_sent", email: e, payload: { posts: ps.map((p) => p.id), week: wk.key } }))); } catch { /* log only */ }
  out.sent = batch.length;
  return out;
}

// One sample newsletter to a single address (the owner's "send me a test" button). Not logged, so it never counts as sent to a student.
export async function sendDigestTest(to, sample = {}) {
  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) return { ok: false, error: "email not set up (RESEND_API_KEY / FROM_EMAIL)" };
  const posts = await loadIndex();
  if (posts.length < PER_EMAIL) return { ok: false, error: "the blog list is not published yet (it appears after the next site deploy)" };
  const student = { email: to, first_name: sample.name || "Michael", student_type: sample.type || "aspirant", selected_exams: sample.exams || ["jamb", "waec"] };
  const pick = pickPosts(posts, student, new Set(), lagosWeek().key);
  const m = buildDigest(student, pick.posts, pick.exams, to);
  try {
    const r = await new Resend(process.env.RESEND_API_KEY).emails.send({ from: `EliteScholars <${process.env.FROM_EMAIL}>`, to, subject: `[Test] ${m.subject}`, html: m.html });
    return r && r.error ? { ok: false, error: r.error.message || "send failed" } : { ok: true };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}
