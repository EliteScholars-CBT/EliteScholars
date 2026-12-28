// Weekly newsletter: "Your week" progress summary + up to three blog posts picked for each student, sent on Sundays at 5pm Lagos (with a Monday 5pm catch-up).
// Everyone gets it, free or Pro. One email a week keeps us inside the 3-emails-per-student limit.
//
// Who: every student who is NOT a partner, has not unsubscribed, is not suspended and has a real inbox.
// What: 3 posts from the live blog (public/blog/newsletter-index.json, rebuilt with every deploy and daily).
//   Two are matched to the student's exam(s) / student type; the third is a study-tips or career read for variety.
//   A student never gets the same post twice. If there are no new posts for them, the email is just their progress summary.
// Progress: quizzes, questions, accuracy, XP and streak from the last 7 days (events.quiz_complete + profiles), best and weakest subject.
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
const WEEKLY_CAP = 60;            // most newsletters per run. A Monday catch-up sends the rest, so a big list never eats the whole daily email quota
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


// ---- Your week: progress numbers from the last 7 days -------------------------------------------------------------
const SUBJECT_LABEL = (s) => String(s || "").replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// email -> { quizzes, answered, correct, xp, subjects: {name: {c, t}} }  (from quiz_complete events)
export function weekStats(events) {
  const m = new Map();
  for (const ev of events || []) {
    const e = lc(ev.email); if (!e) continue;
    const p = ev.payload || {};
    const t = Number(p.totalQ) || 0, c = Number(p.correct) || 0;
    if (!m.has(e)) m.set(e, { quizzes: 0, answered: 0, correct: 0, xp: 0, subjects: {} });
    const r = m.get(e);
    r.quizzes += 1; r.answered += t; r.correct += c; r.xp += Number(p.xpEarned) || 0;
    const k = lc(p.subject); if (k) { r.subjects[k] = r.subjects[k] || { c: 0, t: 0 }; r.subjects[k].c += c; r.subjects[k].t += t; }
  }
  return m;
}

// Subject picks need a fair sample (at least 10 questions) before we call anything "best" or "needs work".
export function subjectPicks(stat) {
  const rows = Object.entries((stat && stat.subjects) || {}).filter(([, v]) => v.t >= 10).map(([k, v]) => ({ k, pct: Math.round((v.c / v.t) * 100) })).sort((a, b) => b.pct - a.pct);
  if (rows.length < 2) return { best: rows[0] || null, weak: null };
  return { best: rows[0], weak: rows[rows.length - 1].pct < rows[0].pct ? rows[rows.length - 1] : null };
}

export function progressBlock(student, stat) {
  const streak = Number(student.current_streak) || 0;
  const acc = stat && stat.answered ? Math.round((stat.correct / stat.answered) * 100) : null;
  if (!stat || !stat.quizzes) {
    const text = `<p style="margin:0 0 14px">You did not practise this week, and that is okay. A restart can be small: ten questions today is enough to get moving again${streak ? "" : " and begin a new streak"}.</p>`;
    return { rows: null, text };
  }
  const { best, weak } = subjectPicks(stat);
  let text = `<p style="margin:0 0 14px">${acc >= 70 ? "Strong week. " : acc >= 50 ? "Solid effort this week. " : "Every quiz teaches you something, so keep going. "}You answered <b>${stat.answered}</b> question${stat.answered === 1 ? "" : "s"} across <b>${stat.quizzes}</b> quiz${stat.quizzes === 1 ? "" : "zes"}${acc !== null ? ` and got <b>${acc}%</b> right` : ""}.</p>`;
  if (best) text += `<p style="margin:0 0 14px">Your best subject was <b>${esc(SUBJECT_LABEL(best.k))}</b> (${best.pct}%).${weak ? ` ${esc(SUBJECT_LABEL(weak.k))} (${weak.pct}%) is the one to give a little extra time next week.` : ""}</p>`;
  const rows = [["Quizzes this week", String(stat.quizzes)], ["Questions answered", String(stat.answered)], ["Accuracy", acc !== null ? `${acc}%` : "-"], ["XP earned", String(stat.xp)]];
  if (streak) rows.push(["Current streak", `${streak} day${streak === 1 ? "" : "s"}`]);
  return { rows, text };
}

const card = (post, email) => {
  const url = digestUrl(email, post.id, post.category);
  const img = post.cover ? `<a href="${esc(url)}"><img src="${esc(`${SITE}/blog/${post.cover}`)}" alt="" width="496" style="display:block;width:100%;max-width:496px;height:auto;border-radius:12px;margin:0 0 10px"></a>` : "";
  return `<div style="margin:0 0 22px;padding:0 0 22px;border-bottom:1px solid #ece7fb">${img}<div style="font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#7c3aed;margin:0 0 4px">${esc(post.categoryLabel || post.category)}${post.readTime ? ` &middot; ${Number(post.readTime)} min read` : ""}</div><a href="${esc(url)}" style="display:block;color:#1a1433;text-decoration:none;font-weight:800;font-size:17px;line-height:1.35;margin:0 0 6px">${esc(post.title)}</a>${post.excerpt ? `<div style="color:#4b4470;font-size:14px;line-height:1.6;margin:0 0 8px">${esc(post.excerpt)}</div>` : ""}<a href="${esc(url)}" style="color:#7c3aed;font-weight:800;font-size:14px;text-decoration:none">Read the article &rarr;</a></div>`;
};

export function buildDigest(student, posts, exams, email, stat) {
  const name = String(student.first_name || student.username || "there").trim().split(/\s+/)[0] || "there";
  const focus = exams[0] ? EXAM_LABEL[exams[0]] : "";
  const prog = progressBlock(student, stat);
  const reads = posts.length
    ? `<p style="margin:18px 0 18px;font-weight:800;color:#1a1433">${posts.length} read${posts.length === 1 ? "" : "s"} picked for you${focus ? `, with a focus on ${esc(focus)}` : ""}</p>${posts.map((p) => card(p, email)).join("")}`
    : "";
  const acc = stat && stat.answered ? Math.round((stat.correct / stat.answered) * 100) : null;
  const html = layout({
    preheader: stat && stat.quizzes ? `${stat.quizzes} quiz${stat.quizzes === 1 ? "" : "zes"}, ${acc}% right. Here is your week.` : "Here is your week on EliteScholars.", emoji: "📊", heading: "Your week on EliteScholars",
    body: `<p style="margin:0 0 14px">Hey ${esc(name)}, here is how your week went.</p>${prog.text}`,
    rows: prog.rows,
    cta: { label: stat && stat.quizzes ? "Keep your streak going" : "Start a quick quiz", url: `${SITE}/app` },
    note: `You get this note on Sundays because you have an EliteScholars account. <a href="${unsubUrl(email)}" style="color:#7c3aed">Stop these emails</a> any time.`,
  });
  const withReads = reads ? html.replace(/<div class="es-fade3">/, (m) => reads + m) : html;
  const subject = stat && stat.quizzes ? `${name}, your week: ${stat.quizzes} quiz${stat.quizzes === 1 ? "" : "zes"}, ${acc}% right` : `${name}, your week on EliteScholars`;
  return { subject, html: withReads };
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
  const posts = await loadIndex(); // may be empty: the progress summary still goes out

  const since = new Date(Date.now() - HISTORY_DAYS * DAY).toISOString();
  const weekAgo = new Date(Date.now() - 7 * DAY).toISOString();
  const [students, partners, optouts, history, weekEvents] = await Promise.all([
    all(sb, "profiles", "email,first_name,username,student_type,selected_exams,suspended,current_streak"),
    all(sb, "partners", "email"),
    all(sb, "email_optouts", "email"),
    all(sb, "events", "email,payload,created_at", (q) => q.eq("type", "digest_sent").gte("created_at", since)),
    all(sb, "events", "email,payload", (q) => q.eq("type", "quiz_complete").gte("created_at", weekAgo)),
  ]);
  const stats = weekStats(weekEvents);
  const skip = new Set([...partners, ...optouts].map((r) => lc(r.email)));
  const sentBy = new Map(); const thisWeek = new Set(); const lastSent = new Map();
  for (const h of history) {
    const e = lc(h.email); if (!e) continue;
    if (!sentBy.has(e)) sentBy.set(e, new Set());
    for (const id of (h.payload && h.payload.posts) || []) sentBy.get(e).add(id);
    if (h.created_at >= wk.startIso) thisWeek.add(e);
    if (!lastSent.has(e) || h.created_at > lastSent.get(e)) lastSent.set(e, h.created_at);
  }

  const due = [];
  for (const u of students) {
    const e = lc(u.email);
    if (!e || !e.includes("@") || skip.has(e) || u.suspended || e.endsWith("@students.elitescholars.site") || thisWeek.has(e)) continue;
    const pick = pickPosts(posts, u, sentBy.get(e) || new Set(), wk.key);
    due.push({ u, e, stat: stats.get(e), ...pick }); // everyone gets "Your week"; the reads are added when there is something new
  }
  due.sort((a, b) => String(lastSent.get(a.e) || "").localeCompare(String(lastSent.get(b.e) || ""))); // never-sent first, then longest wait: nobody is left at the back of the queue
  out.due = due.length;
  const batch = due.slice(0, WEEKLY_CAP);
  out.waiting = due.length - batch.length;
  if (dryRun || !batch.length) return out;

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = `EliteScholars <${process.env.FROM_EMAIL}>`;
  const msgs = batch.map(({ u, e, posts: ps, exams, stat }) => { const m = buildDigest(u, ps, exams, e, stat); return { from, to: e, subject: m.subject, html: m.html, headers: { "List-Unsubscribe": `<${unsubUrl(e)}>` } }; });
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
  const student = { email: to, first_name: sample.name || "Michael", student_type: sample.type || "aspirant", selected_exams: sample.exams || ["jamb", "waec"], current_streak: 4 };
  const pick = pickPosts(posts, student, new Set(), lagosWeek().key);
  const demo = { quizzes: 3, answered: 60, correct: 42, xp: 210, subjects: { biology: { c: 17, t: 20 }, mathematics: { c: 13, t: 20 }, english: { c: 12, t: 20 } } };
  const m = buildDigest(student, pick.posts, pick.exams, to, demo);
  try {
    const r = await new Resend(process.env.RESEND_API_KEY).emails.send({ from: `EliteScholars <${process.env.FROM_EMAIL}>`, to, subject: `[Test] ${m.subject}`, html: m.html });
    return r && r.error ? { ok: false, error: r.error.message || "send failed" } : { ok: true };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}
