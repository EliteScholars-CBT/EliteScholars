// Admin: our stored copy of the ALOC past questions. Owner only.
//   GET  /api/data?route=admin/aloc&op=status                     stored totals, recent syncs, whether the key is set up
//   GET  /api/data?route=admin/aloc&op=catalog                    ALOC's free subject list (0 credits)
//   POST /api/data?route=admin/aloc&op=sync   {subject?, examType?, year?, maxPages?, cursor?, contentSource?}
//   GET  /api/data?route=admin/aloc&op=list&subject=&examType=&year=&limit=&offset=   pull stored questions
import { sendOk, sendErr, setCors, readBody } from "../_helpers/response.js";
import { getSupabase } from "../_helpers/supabase.js";
import { adminFromToken } from "./admin.js";
import { alocConfigured, alocGet, syncQuestions, pickStored } from "../_helpers/alocBank.js";

const clean = (v) => String(v || "").trim().toLowerCase().slice(0, 60);

async function allRows(sb, table, cols, maxPages = 20) {
  const out = [];
  for (let i = 0; i < maxPages; i++) {
    const { data } = await sb.from(table).select(cols).range(i * 1000, i * 1000 + 999);
    if (!data || !data.length) break;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  const who = adminFromToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!who) return sendErr(res, "Session expired. Please sign in again.", 401);
  if (!who.owner) return sendErr(res, "Only the owner can use the question bank.", 403);
  const op = String(req.query?.op || "status");
  try {
    const sb = getSupabase();

    if (op === "status") {
      const rows = await allRows(sb, "aloc_questions", "exam_type,subject,year");
      const by = {};
      for (const r of rows) { const k = `${r.exam_type || "?"}|${r.subject || "?"}`; by[k] = by[k] || { examType: r.exam_type, subject: r.subject, count: 0, years: new Set() }; by[k].count += 1; if (r.year) by[k].years.add(r.year); }
      const groups = Object.values(by).map((g) => ({ examType: g.examType, subject: g.subject, count: g.count, years: [...g.years].sort((a, b) => a - b) })).sort((a, b) => b.count - a.count);
      const { data: logs } = await sb.from("aloc_sync_log").select("id,started_at,admin_name,subject,exam_type,year,content_source,pages,fetched,inserted,duplicates,credits_used,credits_remaining,next_cursor,status,note").order("started_at", { ascending: false }).limit(25);
      const lastCredits = (logs || []).find((l) => l.credits_remaining !== null);
      return sendOk(res, { configured: alocConfigured(), total: rows.length, groups, logs: logs || [], creditsRemaining: lastCredits ? lastCredits.credits_remaining : null });
    }

    if (!alocConfigured() && (op === "catalog" || op === "sync")) return sendErr(res, "The ALOC key is not set up yet. Add ALOC_ACCESS_TOKEN in Vercel (Production) and redeploy.", 400);

    if (op === "catalog") {
      const r = await alocGet("/subjects");
      if (r.status !== 200) return sendErr(res, (r.body && (r.body.message || r.body.error)) || `ALOC answered with status ${r.status}.`, 502);
      const subjects = (Array.isArray(r.body && r.body.data) ? r.body.data : []).map((s) => ({ name: s.name, displayName: s.displayName || s.name, questionCount: s.questionCount ?? null, examTypes: s.examTypes || [], yearRange: s.yearRange || null }));
      return sendOk(res, { subjects });
    }

    if (op === "sync") {
      if (req.method !== "POST") return sendErr(res, "Use POST.", 405);
      const b = readBody(req);
      const subject = clean(b.subject), examType = clean(b.examType), year = Number(b.year) || null;
      if (!subject && !examType && !year) return sendErr(res, "Pick at least a subject, an exam type or a year (ALOC requires one).", 400);
      const contentSource = ["historical", "synthetic", "all"].includes(b.contentSource) ? b.contentSource : "historical";
      const maxPages = Math.max(1, Math.min(15, Number(b.maxPages) || 5));
      const result = await syncQuestions({ subject, examType, year, contentSource, cursor: b.cursor ? String(b.cursor).slice(0, 2000) : null, maxPages, adminName: who.name || "Owner" });
      return sendOk(res, { result });
    }

    if (op === "list") {
      const q = req.query || {};
      const r = await pickStored({ subject: clean(q.subject), examType: clean(q.examType), year: Number(q.year) || null, limit: Number(q.limit) || 50, offset: Number(q.offset) || 0, random: q.random === "1" });
      return sendOk(res, r);
    }

    return sendErr(res, "Unknown action.", 400);
  } catch (e) {
    console.error("[admin aloc]", e && e.message);
    return sendErr(res, "Something went wrong with the question bank.", 500);
  }
}
