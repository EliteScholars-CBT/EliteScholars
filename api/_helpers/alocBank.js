// Our own copy of the ALOC past questions (table aloc_questions), plus the sync log (aloc_sync_log).
// The ALOC secret key lives ONLY in the Vercel environment variable ALOC_ACCESS_TOKEN. It is never written to code,
// the database or any file. ALOC_BASE_URL is optional (default: ALOC's production address).
import { getSupabase } from "./supabase.js";

const BASE = () => String(process.env.ALOC_BASE_URL || "https://dev.aloc.com.ng/api/v1").replace(/\/+$/, "");
export const alocConfigured = () => !!process.env.ALOC_ACCESS_TOKEN;

// One call to ALOC. Returns { status, body, creditsRemaining, creditsUsed, retryAfter }.
export async function alocGet(path, params = {}, timeoutMs = 9000) {
  const url = new URL(BASE() + path);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(url.toString(), { headers: { "X-API-Key": process.env.ALOC_ACCESS_TOKEN || "", Accept: "application/json" }, signal: ctl.signal });
    let body = null;
    try { body = await r.json(); } catch { body = null; }
    const num = (h) => { const n = Number(String(r.headers.get(h) || "").replace(/,/g, "")); return Number.isFinite(n) && r.headers.get(h) !== null ? n : null; };
    return { status: r.status, body, creditsRemaining: num("x-credits-remaining") ?? (body && body.meta && body.meta.creditsRemaining) ?? null, creditsUsed: num("x-credits-used") ?? (body && body.meta && body.meta.creditsUsed) ?? 0, retryAfter: num("retry-after") };
  } finally { clearTimeout(timer); }
}

// ALOC question -> our row. The whole original is kept in raw so nothing is ever lost.
export function toRow(q) {
  const prov = q.provenance || {};
  const meta = q.metadata || {};
  return {
    aloc_id: String(q.id),
    exam_type: q.examType ? String(q.examType).toLowerCase() : null,
    subject: q.subject ? String(q.subject).toLowerCase() : null,
    year: Number.isFinite(Number(q.year)) ? Number(q.year) : null,
    country: q.country || null,
    question: String(q.text || ""),
    options: q.options && typeof q.options === "object" ? q.options : {},
    correct_answer: q.correctAnswer ? String(q.correctAnswer).toLowerCase() : null,
    has_passage: !!q.hasPassage,
    passage: q.section || null,
    passage_group: q.category || null,
    content_source: prov.contentSource || null,
    review_status: prov.reviewStatus || null,
    topic: q.topic || meta.topic || null,
    subtopic: q.subtopic || meta.subtopic || null,
    difficulty: Number.isFinite(Number(q.difficultyScore ?? meta.difficultyScore)) ? Number(q.difficultyScore ?? meta.difficultyScore) : null,
    raw: q,
  };
}

// Pull pages from ALOC and keep them. Stops on: no more pages, page budget, time budget, rate limit, low credits or an error.
export async function syncQuestions({ subject, examType, year, contentSource = "historical", cursor = null, maxPages = 5, keepCredits = 20, adminName = "", budgetMs = 22000 }) {
  const sb = getSupabase();
  const t0 = Date.now();
  const out = { pages: 0, fetched: 0, inserted: 0, duplicates: 0, creditsUsed: 0, creditsRemaining: null, nextCursor: cursor || null, hasMore: true, status: "ok", note: "" };
  const { data: logRow } = await sb.from("aloc_sync_log").insert({ admin_name: adminName || null, subject: subject || null, exam_type: examType || null, year: year || null, content_source: contentSource, status: "running" }).select("id").single();
  let cur = cursor || null;
  try {
    while (out.pages < maxPages && Date.now() - t0 < budgetMs) {
      const r = await alocGet("/questions", { subject, examType, year, contentSource, limit: 15, cursor: cur || undefined });
      if (r.creditsRemaining !== null) out.creditsRemaining = r.creditsRemaining;
      if (r.status === 429) { out.status = "rate_limited"; out.note = `ALOC asked us to wait ${r.retryAfter || 60} seconds. Press Continue after that.`; break; }
      if (r.status !== 200) { out.status = "error"; out.note = (r.body && (r.body.message || r.body.error)) ? `ALOC said: ${r.body.message || r.body.error}` : `ALOC answered with status ${r.status}.`; out.hasMore = false; break; }
      out.pages += 1; out.creditsUsed += Number(r.creditsUsed) || 1;
      const list = Array.isArray(r.body && r.body.data) ? r.body.data : [];
      out.fetched += list.length;
      if (list.length) {
        const rows = list.filter((q) => q && q.id && q.text).map(toRow);
        const { data: ins, error } = await sb.from("aloc_questions").upsert(rows, { onConflict: "aloc_id", ignoreDuplicates: true }).select("aloc_id");
        if (error) { out.status = "error"; out.note = `Could not save: ${error.message}`; break; }
        out.inserted += (ins || []).length;
        out.duplicates += rows.length - (ins || []).length;
      }
      const pg = (r.body && r.body.pagination) || {};
      cur = pg.nextCursor || null;
      out.nextCursor = cur; out.hasMore = !!(pg.hasMore && cur);
      if (!out.hasMore) { out.note = "Reached the end of this selection."; break; }
      if (out.creditsRemaining !== null && out.creditsRemaining <= keepCredits) { out.status = "low_credits"; out.note = `Stopped: only ${out.creditsRemaining} credits left (we keep ${keepCredits} in reserve).`; break; }
    }
    if (!out.note && out.hasMore) out.note = "More is available. Press Continue.";
  } catch (e) {
    out.status = "error"; out.note = e && e.name === "AbortError" ? "ALOC took too long to answer. Try again." : String((e && e.message) || e);
  }
  if (logRow && logRow.id) await sb.from("aloc_sync_log").update({ pages: out.pages, fetched: out.fetched, inserted: out.inserted, duplicates: out.duplicates, credits_used: out.creditsUsed, credits_remaining: out.creditsRemaining, next_cursor: out.hasMore ? out.nextCursor : null, status: out.status, note: out.note }).eq("id", logRow.id);
  return out;
}

// Pull stored questions for use inside the app or an export. Always filtered, never the whole table at once.
export async function pickStored({ subject, examType, year, limit = 20, offset = 0, random = false, includeRaw = false }) {
  const sb = getSupabase();
  const cols = includeRaw ? "*" : "aloc_id,exam_type,subject,year,country,question,options,correct_answer,has_passage,passage,passage_group,content_source,review_status,topic,subtopic,difficulty,status";
  let q = sb.from("aloc_questions").select(cols, { count: "exact" }).eq("status", "active");
  if (subject) q = q.eq("subject", String(subject).toLowerCase());
  if (examType) q = q.eq("exam_type", String(examType).toLowerCase());
  if (year) q = q.eq("year", Number(year));
  const n = Math.max(1, Math.min(1000, Number(limit) || 20));
  if (random) {
    const { count } = await q.range(0, 0);
    const total = count || 0;
    const start = total > n ? Math.floor(Math.random() * (total - n + 1)) : 0;
    const { data, error } = await q.order("aloc_id").range(start, start + n - 1);
    if (error) throw new Error(error.message);
    return { total, rows: (data || []).sort(() => Math.random() - 0.5) };
  }
  const { data, count, error } = await q.order("year", { ascending: false }).order("aloc_id").range(Number(offset) || 0, (Number(offset) || 0) + n - 1);
  if (error) throw new Error(error.message);
  return { total: count || 0, rows: data || [] };
}
