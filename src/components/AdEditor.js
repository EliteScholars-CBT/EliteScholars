// Ad editor for the merchant Ads manager. Ads run in the marketplace: the shopper sees the listing's own card marked Sponsored.
// The price follows the number of views the merchant picks (naira per 1,000 views).
import React, { useState, useEffect } from 'react';
import { Ic, naira, mcall, putFile } from '../utils/mkui';
import '../styles/ad-editor.css';

// Ads manager API call (merchant token). Never throws.
export async function acall(op, { method = 'GET', body, token } = {}) {
  try {
    const r = await fetch(`/api/data?route=ads/${op}`, { method, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    return { status: r.status, ...d };
  } catch { return { status: 0, success: false, error: 'Network problem. Check your connection and try again.' }; }
}

const STEPS = [1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000, 30000, 50000, 75000, 100000, 150000, 200000];
const nearest = (list, v) => { let b = 0; list.forEach((s, i) => { if (Math.abs(s - v) < Math.abs(list[b] - v)) b = i; }); return b; };
const fmt = (n) => Number(n).toLocaleString('en-NG');

export default function AdEditor({ initial, meta, token, onClose, onSaved, toast }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [up, setUp] = useState(null);
  const [slide, setSlide] = useState(0);
  const { settings } = meta;
  const steps = STEPS.filter((s) => s >= (settings.minViews || 1000) && s <= (settings.maxViews || 200000));
  const idx = nearest(steps, Number(f.views) || 5000);
  const views = steps[idx];
  const days = Math.max(1, Math.min(settings.maxDays, Number(f.days) || 30));
  const cost = Math.ceil(views / 1000) * (settings.cpm || 0);
  const perDay = Math.max(1, Math.round(views / days));
  const listing = meta.listings.find((l) => l.id === f.listingId);
  const canSubmit = !f.id || ['draft', 'rejected'].includes(initial.status);
  const name = (f.name || '').trim();
  const imgs = f.images || [];
  const shownImgs = imgs.length ? imgs : (listing && listing.image ? [listing.image] : []);
  useEffect(() => {
    if (shownImgs.length < 2) return undefined;
    const t = setInterval(() => setSlide((x) => (x + 1) % shownImgs.length), 10000);
    return () => clearInterval(t);
  }, [shownImgs.length]); // eslint-disable-line react-hooks/exhaustive-deps

  async function addImages(e) {
    const files = Array.from((e.target.files) || []);
    e.target.value = '';
    const room = 3 - (f.imagePaths || []).length;
    if (!files.length || room <= 0) return;
    setErr('');
    for (const file of files.slice(0, room)) {
      if (file.size > 4 * 1024 * 1024) { setErr('Each picture must be under 4 MB.'); continue; }
      setUp(0);
      const u = await mcall('image-url', { method: 'POST', token, body: { name: file.name } });
      if (!u.success) { setErr(u.error || 'Could not start the upload.'); setUp(null); return; }
      try { await putFile(u.url, file, setUp); setF((x) => ({ ...x, imagePaths: [...(x.imagePaths || []), u.path], images: [...(x.images || []), u.preview] })); }
      catch { setErr('The upload did not finish. Try again.'); }
      setUp(null);
    }
  }
  const dropImg = (i) => setF((x) => ({ ...x, imagePaths: (x.imagePaths || []).filter((_, k) => k !== i), images: (x.images || []).filter((_, k) => k !== i) }));

  async function save(submit) {
    setErr('');
    if (name.length < 4) { setErr('Tell us what you are promoting (at least 4 letters).'); return; }
    if (!f.listingId) { setErr('Choose which of your live listings shoppers should open.'); return; }
    setBusy(true);
    const body = { id: f.id || undefined, listingId: f.listingId, name, title: name, body: '', cta: 'Open', days, views, imagePaths: f.imagePaths || [], placements: ['market'], targeting: { exams: [], interests: [] } };
    const r = await acall('save', { method: 'POST', token, body });
    if (!r.success) { setBusy(false); setErr(r.error || 'Could not save the ad.'); return; }
    if (submit) {
      const s = await acall('submit', { method: 'POST', token, body: { id: r.id } });
      setBusy(false);
      if (!s.success) { setErr(s.error || 'Saved, but it could not be sent for review.'); onSaved(); return; }
      toast(s.message); onSaved(); onClose(); return;
    }
    setBusy(false); toast('Ad saved.'); onSaved(); onClose();
  }

  return (
    <div className="mk-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mk-sheet ae-sheet" role="dialog" aria-modal="true" aria-label="Ad editor">
        <div className="ae-head">
          <div><h2>{f.id ? 'Edit ad' : 'New ad'}</h2><p>Our team reviews every ad before it shows. Keep it honest and clear about what you are selling.</p></div>
          <button type="button" className="mk-btn ghost sm" onClick={onClose} aria-label="Close">Close</button>
        </div>
        {initial.status === 'rejected' && initial.reviewNote && <div className="mk-note" style={{ marginBottom: 12 }}><b>What to fix:</b> {initial.reviewNote}</div>}
        {err && <div className="mk-err" role="alert">{err}</div>}

        <div className="ae-grid">
          <div className="ae-form">
            <label className="mk-f">What product or service are you promoting? <small>{name.length}/60</small>
              <input value={f.name || ''} maxLength={60} onChange={(e) => setF((x) => ({ ...x, name: e.target.value }))} placeholder="e.g. Handmade school bags, CV writing, iPhone cases" />
            </label>
            <label className="mk-f">Which listing should shoppers open?
              <select value={f.listingId} onChange={(e) => setF((x) => ({ ...x, listingId: e.target.value }))}>
                <option value="">Choose one of your live listings</option>
                {meta.listings.map((l) => <option key={l.id} value={l.id}>{l.title} ({naira(l.price)})</option>)}
              </select>
              {!meta.listings.length && <small style={{ color: 'var(--bad, #f87171)' }}>You have no live listings yet. Ads need a live listing to promote.</small>}
            </label>

            <div className="mk-f">Pictures <small>{(f.imagePaths || []).length}/3</small>
              <div className="ae-pics">
                {imgs.map((u, i) => <div key={u} className="ae-pic"><img src={u} alt="" /><button type="button" aria-label={`Remove picture ${i + 1}`} onClick={() => dropImg(i)}>&times;</button></div>)}
                {imgs.length < 3 && (
                  <label className={`ae-add${up !== null ? ' busy' : ''}`}>
                    <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={addImages} disabled={up !== null} />
                    <Ic n="plus" size={20} /><span>{up !== null ? `${Math.round(up)}%` : 'Add'}</span>
                  </label>
                )}
              </div>
              <small>Add up to 3 pictures (JPG, PNG or WEBP, under 4 MB each). With more than one, they take turns on your ad. No picture? We use your listing's cover.</small>
            </div>

            <div className="mk-f">
              <div className="ae-views"><span>How many views do you want?</span><b>{fmt(views)}</b></div>
              <input className="ae-range" type="range" min="0" max={steps.length - 1} step="1" value={idx} onChange={(e) => setF((x) => ({ ...x, views: steps[Number(e.target.value)] }))} aria-label="Number of views" aria-valuetext={`${fmt(views)} views`} />
              <div className="ae-scale"><span>{fmt(steps[0])}</span><span>{fmt(steps[steps.length - 1])}</span></div>
              <small>A view is one time your ad is shown to a shopper. The more views you pick, the higher the price.</small>
            </div>

            <div className="mk-f">Stop after at most
              <div className="mk-filter" role="group" aria-label="Duration" style={{ flexWrap: 'wrap' }}>{[7, 14, 30, 60, 90].filter((n) => n <= settings.maxDays).map((n) => <button key={n} type="button" aria-pressed={days === n} className={days === n ? 'on' : ''} onClick={() => setF((x) => ({ ...x, days: n }))}>{n} days</button>)}</div>
              <small>The ad ends when it has had all its views or when these days are up, whichever comes first.</small>
            </div>
          </div>

          <aside className="ae-side">
            <div className="ae-previewlabel">Preview in the marketplace</div>
            <div className="ae-card" aria-label="Ad preview">
              <div className="ae-img">
                {shownImgs.length ? shownImgs.map((u, k) => <img key={u} src={u} alt="" style={{ opacity: k === slide % shownImgs.length ? 1 : 0, transition: 'opacity .6s' }} />) : <Ic n="mega" size={40} />}
                <span className="ae-badge">Sponsored</span>
              </div>
              <div className="ae-body">
                <span className="ae-cat">{listing ? listing.category : 'Category'}</span>
                <h4>{listing ? listing.title : (name || 'Your listing title')}</h4>
                <div className="ae-by">Your shop</div>
                <div className="ae-foot"><b>{listing ? naira(listing.price) : naira(0)}</b></div>
              </div>
            </div>
            <div className="ae-sum">
              <div><span>Views</span><b>{fmt(views)}</b></div>
              <div><span>About</span><b>{fmt(perDay)} a day</b></div>
              <div className="tot"><span>Cost</span><b>{settings.cpm > 0 ? naira(cost) : 'Free'}</b></div>
              <small>{settings.cpm > 0 ? `${naira(settings.cpm)} for every 1,000 views. Taken from your earnings when the ad is approved.` : 'Free during our launch offer. No charge for this ad.'}</small>
            </div>
          </aside>
        </div>

        <div className="mk-acts" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="mk-btn ghost" onClick={onClose}>Cancel</button>
          <button type="button" className={`mk-btn ${canSubmit ? 'ghost' : ''}`} disabled={busy} onClick={() => save(false)}>{busy ? 'Saving…' : canSubmit ? 'Save draft' : 'Save changes'}</button>
          {canSubmit && <button type="button" className="mk-btn" disabled={busy} onClick={() => save(true)}>Save and send for review</button>}
        </div>
      </div>
    </div>
  );
}
