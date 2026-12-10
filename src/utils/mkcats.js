// Marketplace categories, grouped for the browse page and the merchant sign-up. The flat list must match CATEGORIES in api/_helpers/market.js.
import React from 'react';

export const GROUPS = [
  { id: 'study', label: 'Study materials', tag: 'Notes, past questions and courses', from: '#8B5CF6', to: '#4C1D95', cats: ['Books & notes', 'Past questions', 'Courses & lessons', 'Exam registration help'] },
  { id: 'career', label: 'CV & career', tag: 'CVs, cover letters and applications', from: '#38BDF8', to: '#1D4ED8', cats: ['CV & resume writing', 'Cover letters & LinkedIn', 'Scholarship & admission essays', 'Document typing & editing'] },
  { id: 'creative', label: 'Design', tag: 'Logos and slides', from: '#F472B6', to: '#9D174D', cats: ['Graphic design & logos', 'Slides & presentations'] },
  { id: 'media', label: 'Photo, video & print', tag: 'Shoots, edits and printing', from: '#A78BFA', to: '#5B21B6', cats: ['Photography & video', 'Printing & branding'] },
  { id: 'tech', label: 'Phones & tech', tag: 'Gadgets, accessories and websites', from: '#34D399', to: '#047857', cats: ['Phones & gadgets', 'Computer accessories', 'Websites & apps'] },
  { id: 'fashion', label: 'Fashion & style', tag: 'Clothes, shoes, bags and more', from: '#FBBF24', to: '#B45309', cats: ['Clothing & fashion', 'Shoes & bags', 'Uniforms', 'Jewellery & accessories'] },
  { id: 'beauty', label: 'Beauty & care', tag: 'Skincare and beauty', from: '#F9A8D4', to: '#BE185D', cats: ['Beauty & skincare'] },
  { id: 'campus', label: 'Campus life', tag: 'Everyday essentials', from: '#FB7185', to: '#9F1239', cats: ['Stationery & school supplies', 'Hostel & room essentials', 'Other'] },
];
export const ALL_CATEGORIES = GROUPS.flatMap((g) => g.cats);
export const groupOf = (cat) => GROUPS.find((g) => g.cats.includes(cat)) || GROUPS[GROUPS.length - 1];

const PATHS = {
  study: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>',
  career: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  creative: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.2-1.6-.4-1 .2-2.4 1.5-2.4H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  media: '<path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/>',
  beauty: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  tech: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  fashion: '<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
  campus: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};
export const MkIcon = ({ n, size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }} dangerouslySetInnerHTML={{ __html: PATHS[n] || '' }} />;
