// Ad editor for the merchant Ads manager: creative, duration and cost preview. Ads run in the marketplace only.
import React, { useState } from 'react';
import { Ic, naira } from '../utils/mkui';

// Ads manager API call (merchant token). Never throws.
export async function acall(op, { method = 'GET', body, token } = {}) {
  try {
    const r = await fetch(`/api/data?route=ads/${op}`, { method, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    return { status: r.status, ...d };
  } catch { return { status: 0, success: false, error: 'Network problem. Check your connection and try again.' }; }
}

export const PLACE = { market: 'Marketplace' };

export default function AdEditor({ initial, meta, token, onClose, onSaved, toast }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const { settings } = meta;
  const listing = meta.listings.find((l) => l.id === f.listingId);
  const cost = settings.ratePerDay * (Number(f.days) || 0);
  const canSubmit = !f.id || ['draft', 'rejected'].includes(initial.status);

  async function save(submit) {
    setErr(''); setBusy(true);
    const body = { id: f.id || undefined, listingId: f.listingId || undefined, name: f.name, title: f.title, body: f.body, cta: f.cta, link: f.link, imageRaw: f.listingId ? undefined : f.imageRaw, days: Number(f.days) || 7, placements: ['market'], targeting: { exams: [], interests: [] } };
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
      <div className="mk-sheet" style={{ maxWidth: 640 }} role="dialog" aria-modal="true" aria-label="Ad editor">
        <h2>{f.id ? 'Edit ad' : 'New ad'}</h2>
        <p style={{ color: 'var(--sub)', fontSize: 13.5, marginTop: 0 }}>Our team reviews every ad before it shows. Keep it honest and clear about what you are selling.</p>
        {initial.status === 'rejected' && initial.reviewNote && <div className="mk-note" style={{ marginBottom: 12 }}><b>What to fix:</b> {initial.reviewNote}</div>}
        {err && <div className="mk-err" role="alert">{err}</div>}

        <label className="mk-f">What are you promoting?
          <select value={f.listingId} onChange={(e) => { const l = meta.listings.find((x) => x.id === e.target.value); setF((x) => ({ ...x, listingId: e.target.value, ...(l ? { title: x.title || l.title.slice(0, 60), imageRaw: l.imageRaw } : {}) })); }}>
            <option value="">A link of my own</option>{meta.listings.map((l) => <option key={l.id} value={l.id}>{l.title} ({naira(l.price)})</option>)}
          </select></label>
        {!f.listingId && <label className="mk-f">Link <small>Where people go when they tap the ad. Must start with https://</small><input value={f.link} onChange={set('link')} placeholder="https://" /></label>}
        {!f.listingId && <label className="mk-f">Image link <small>Optional. A clear https image.</small><input value={f.imageRaw} onChange={set('imageRaw')} placeholder="https://" /></label>}
        {listing && <div className="mk-note" style={{ marginBottom: 12 }}>Shoppers who tap this ad open your listing, and your cover image is used.</div>}

        <label className="mk-f">Headline <small>{(f.title || '').length}/60</small><input value={f.title} onChange={set('title')} maxLength={60} placeholder="e.g. Handmade school bags, delivered in Lagos" /></label>
        <label className="mk-f">Short text <small>{(f.body || '').length}/160</small><textarea value={f.body} onChange={set('body')} maxLength={160} style={{ minHeight: 64 }} /></label>
        <div className="mk-row2">
          <label className="mk-f">Button text <small>{(f.cta || '').length}/24</small><input value={f.cta} onChange={set('cta')} maxLength={24} placeholder="Open" /></label>
        </div>
        <div className="mk-f">How long should it run? <small>You choose, 1 to {settings.maxDays} days</small>
          <div className="mk-filter" role="group" aria-label="Duration" style={{ flexWrap: 'wrap' }}>{[1, 3, 7, 14, 30, 60, 90].filter((n) => n <= settings.maxDays).map((n) => <button key={n} type="button" aria-pressed={Number(f.days) === n} className={Number(f.days) === n ? 'on' : ''} onClick={() => setF((x) => ({ ...x, days: n }))}>{n === 1 ? '1 day' : `${n} days`}</button>)}</div>
          <input type="number" min="1" max={settings.maxDays} value={f.days} onChange={set('days')} placeholder="Or type your own number of days" />
        </div>

        <div className="mk-note" style={{ marginBottom: 12 }}>Your ad shows as Sponsored at the top of the marketplace, where shoppers are already browsing.</div>

        <div className="mk-note" style={{ marginBottom: 12 }}><Ic n="cash" size={15} /> {settings.ratePerDay > 0 ? <>Cost: <b>{naira(cost)}</b> ({naira(settings.ratePerDay)} a day for {Number(f.days) || 0} days), taken from your earnings when the ad is approved.</> : <><b>Free during our launch offer.</b> No charge for this ad.</>}</div>

        <div className="mk-acts" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="mk-btn ghost" onClick={onClose}>Cancel</button>
          <button type="button" className={`mk-btn ${canSubmit ? 'ghost' : ''}`} disabled={busy} onClick={() => save(false)}>{busy ? 'Saving…' : canSubmit ? 'Save draft' : 'Save changes'}</button>
          {canSubmit && <button type="button" className="mk-btn" disabled={busy} onClick={() => save(true)}>Save and send for review</button>}
        </div>
      </div>
    </div>
  );
}
