import React from 'react';

export const TOKEN_KEY = 'es_partner_token';
export const ICO = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
};
export const Ico = ({ n, size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }} dangerouslySetInnerHTML={{ __html: ICO[n] || '' }} />;

export const STATUS_LABEL = { new: 'New', contacted: 'Contacted', interested: 'Interested', demo: 'Demo booked', negotiating: 'Negotiating', won: 'Won', lost: 'Lost', no_answer: 'No answer' };
export const KIND_LABEL = { school: 'School', tutorial_centre: 'Tutorial centre', individual: 'Individual' };
export const CHANNEL_LABEL = { call: 'Phone call', whatsapp: 'WhatsApp', visit: 'Visit', email: 'Email', sms: 'SMS' };
export const OUTCOME_LABEL = { no_answer: 'No answer', busy: 'Busy', wrong_number: 'Wrong number', call_back: 'Asked to call back', interested: 'Interested', not_interested: 'Not interested', demo_booked: 'Demo booked', won: 'Won', message_sent: 'Message sent', replied: 'Replied' };
export const STATUS_COLOR = { new: '#94a3b8', contacted: '#22d3ee', interested: '#f5b400', demo: '#8b5cf6', negotiating: '#fb923c', won: '#34d399', lost: '#f87171', no_answer: '#64748b' };
export const when = (s) => (s ? new Date(s).toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '');
export const day = (s) => (s ? new Date(s).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' }) : '');
export const dateVal = (s) => (s ? new Date(s).toISOString().slice(0, 10) : '');

export async function api(route, { token, body } = {}) {
  const r = await fetch(`/api/data?route=${route}`, {
    method: body ? 'POST' : 'GET',
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  return { status: r.status, ...d };
}

export const BLANK = { school_name: '', kind: 'school', contact_name: '', phone: '', whatsapp: '', city: '', state: '', students_estimate: '', status: 'new', follow_up_at: '', notes: '' };
export const GRID_COLS = ['school_name', 'kind', 'contact_name', 'phone', 'whatsapp', 'city', 'students_estimate', 'status', 'follow_up_at', 'notes'];


export function Tile({ label, value, sub, color, icon }) {
  return <div className="sp-tile" style={{ '--c': color }}><div className="sp-tile-top"><Ico n={icon} size={16} /><span>{label}</span></div><strong>{value}</strong>{sub && <small>{sub}</small>}</div>;
}
