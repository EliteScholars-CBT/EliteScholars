// api/_routes/library.js — the in-app library for paid shop books.
//   library/list   (signed in)  the books this account owns, with each book's table of contents
//   library/book   (signed in)  ?id=<bookId>&part=<partId>  one part of an owned book
//   library/sample (public)     ?id=<bookId>  the first chapter, free, so people can look inside
// Book text never lives in /public: it is only ever sent here, to an account that has a
// successful payment for the item (payments.plan = "shop:<itemId>"), or to the site owner.
import { sendOk, sendErr, sendMethodNotAllowed, setCors } from "../_helpers/response.js";
import { requireUser, parseSessionToken, tokenFromRequest } from "../_helpers/session.js";
import { rateLimitOk } from "../_helpers/guard.js";
import { getSupabase } from "../_helpers/supabase.js";
import { getShopCatalog } from "../_helpers/shopItems.js";
import { BOOK_PARTS } from "../_helpers/books/index.js";

const OWNER = "michaelokpegboro@gmail.com";
const noStore = (res) => res.setHeader("Cache-Control", "private, no-store, max-age=0");

// A book part is the module's default export. Depending on how the server bundles the file, that can arrive
// wrapped one or two levels deep, so unwrap until the part (the object with a chapters list) is found.
const unwrapPart = (m) => {
  let d = m;
  for (let i = 0; i < 4 && d && !Array.isArray(d.chapters) && d.default; i += 1) d = d.default;
  return d && Array.isArray(d.chapters) ? d : null;
};

async function loadPart(bookId, partId) {
  const loader = BOOK_PARTS[bookId] && BOOK_PARTS[bookId][partId];
  if (!loader) return null;
  return unwrapPart(await loader());
}

// Every book this site sells, keyed by bookId, with the shop item that unlocks it.
async function bookItems() {
  const cat = await getShopCatalog({ includeHidden: true });
  return cat.filter((i) => i.kind === "book" && i.bookId && BOOK_PARTS[i.bookId]);
}

async function ownedItemIds(email) {
  if ((email || "").toLowerCase() === OWNER) return null; // owner may read everything
  const sb = getSupabase();
  const { data } = await sb.from("payments").select("plan").eq("email", email).like("plan", "shop:%").eq("status", "successful").limit(200);
  return new Set((data || []).map((r) => String(r.plan).slice(5)));
}

const tocOf = (part) => ({
  id: part.id, subject: part.subject, title: part.title, color: part.color, tint: part.tint, tagline: part.tagline,
  chapters: (Array.isArray(part.chapters) ? part.chapters : []).map((c) => ({ id: c.id, title: c.title, goal: c.goal })),
});

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET" && req.method !== "POST") return sendMethodNotAllowed(res);
  noStore(res);
  const op = String(req.query?.op || req.query?.route || "").replace(/^library\//, "");
  let who = "";

  try {
    if (op === "health") {
      // Counts only, never book text: lets us see what the live server can really load.
      if (!(await rateLimitOk(req, res, "bookhealth", 30, 3600))) return;
      const out = {};
      for (const b of Object.keys(BOOK_PARTS)) {
        out[b] = {};
        for (const pid of Object.keys(BOOK_PARTS[b])) {
          try {
            const m = await BOOK_PARTS[b][pid]();
            const d = unwrapPart(m);
            out[b][pid] = { ok: !!d, chapters: d ? d.chapters.length : 0, shape: `${Object.keys(m || {}).join(",")} | default: ${m && m.default ? Object.keys(m.default).slice(0, 7).join(",") : "none"}` };
          } catch (e) { out[b][pid] = { ok: false, error: String((e && e.message) || e).slice(0, 160) }; }
        }
      }
      return sendOk(res, { health: out });
    }

    if (op === "sample") {
      try { const p = parseSessionToken(tokenFromRequest(req)); if (p && p.email) who = String(p.email); } catch { /* public */ }
      if (!(await rateLimitOk(req, res, "booksample", 40, 3600))) return;
      const bookId = String(req.query?.id || "");
      const items = await bookItems();
      const item = items.find((i) => i.bookId === bookId && i.active);
      if (!item) return sendErr(res, "Book not found.", 404);
      const ids = Object.keys(BOOK_PARTS[bookId]);
      const part = await loadPart(bookId, ids[0]);
      if (!part || !part.chapters[0]) return sendErr(res, "No sample yet.", 404);
      const ch = part.chapters[0];
      return sendOk(res, { book: { id: bookId, title: item.title }, part: { id: part.id, subject: part.subject, color: part.color, tint: part.tint }, chapter: { ...ch, n: 1 }, sample: true });
    }

    const email = await requireUser(req, res);
    if (!email) return;
    who = email;
    if (!(await rateLimitOk(req, res, "library", 240, 3600, email))) return;

    if (op === "list") {
      const owned = await ownedItemIds(email);
      const items = (await bookItems()).filter((i) => owned === null || owned.has(i.id));
      const books = [];
      for (const it of items) {
        const parts = [];
        for (const pid of Object.keys(BOOK_PARTS[it.bookId])) {
          const p = await loadPart(it.bookId, pid);
          if (p) parts.push(tocOf(p));
        }
        if (!parts.length) continue; // book not written yet
        books.push({ id: it.bookId, itemId: it.id, slug: it.slug, title: it.title, tagline: it.tagline || "", cover: it.cover || null, subjects: it.subjects || [], parts });
      }
      return sendOk(res, { books });
    }

    if (op === "book") {
      const bookId = String(req.query?.id || "");
      const partId = String(req.query?.part || "");
      const items = await bookItems();
      const item = items.find((i) => i.bookId === bookId);
      if (!item) return sendErr(res, "Book not found.", 404);
      const owned = await ownedItemIds(email);
      if (owned !== null && !owned.has(item.id)) return sendErr(res, "You have not bought this book yet.", 403);
      const part = await loadPart(bookId, partId);
      if (!part) return sendErr(res, "Part not found.", 404);
      return sendOk(res, { book: { id: bookId, title: item.title }, part });
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[library]", e?.message);
    // the site owner also gets the technical reason, so a failure can be fixed instead of guessed at
    return res.status(500).json({ success: false, error: "Could not load the library. Try again.", ...(who.toLowerCase() === OWNER ? { detail: String(e?.message || e).slice(0, 200), at: String(e?.stack || "").split("\n").slice(1, 4).map((l) => l.trim().replace(/^at /, "").slice(0, 120)).join(" | ") } : {}) });
  }
}
