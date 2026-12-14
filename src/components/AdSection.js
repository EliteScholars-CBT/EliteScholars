import React, { useEffect, useRef, useState } from 'react';
import { isPremium } from '../utils/premium';
import { useAdsConfig, adsOn } from '../utils/adsConfig';
import { observeAdElement, trackAdClick, flushAdAnalytics } from '../analytics/adAnalytics';
import AdsterraNative from './AdsterraNative';
import { fetchMerchantAds, trackMerchantAd } from '../utils/adTargeting';
import '../styles/ads.css';
import { EmojiIcon } from './Icon';

// Our own promos: shown when no third-party ad is available, or when the admin
// has third-party ads off but "our own ads" on. Internal links only.
const HOUSE = [
  { id: 'premium', icon: '👑', title: 'Go Pro', desc: 'Unlimited topics, CBT and games. No ads, no daily limits.', cta: 'See Pro', link: '/app?src=house-premium' },
  { id: 'files', icon: '📄', title: 'Study from your own notes', desc: 'Upload a PDF or DOCX and get lessons, flashcards and quizzes.', cta: 'Try it', link: '/app?src=house-files' },
  { id: 'squad', icon: '👥', title: 'Study with a squad', desc: 'Make a squad, chat, and climb the leaderboard together.', cta: 'Open squads', link: '/app?src=house-squad' },
];

function HouseCard({ slot, placement, examType, own = [] }) {
  const pool = own.length ? [...own.map((o) => ({ id: `own-${o.id}`, icon: '📣', title: o.title, desc: o.desc, cta: o.cta, link: o.link, image: o.image, ext: true })), ...HOUSE] : HOUSE;
  const ad = pool[Math.abs(slot) % pool.length];
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return undefined;
    return observeAdElement(ref.current, `${placement}-${ad.id}`, 'house', examType, ad.link);
  }, [ad.id, ad.link, placement, examType]);
  return (
    <div ref={ref}>
      <a className="ad-custom-card" href={ad.link} {...(ad.ext ? { target: '_blank', rel: 'noopener sponsored' } : {})} aria-label={`Promo: ${ad.title}`} onClick={() => trackAdClick('house', `${placement}-${ad.id}`, ad.link, examType)}>
        {ad.image ? <img className="ad-custom-img" src={ad.image} alt="" loading="lazy" /> : <div className="ad-custom-img-placeholder"><EmojiIcon emoji={ad.icon} size="1.3em" /></div>}
        <div className="ad-custom-body">
          <div className="ad-custom-badge">{ad.ext ? 'Sponsored' : 'EliteScholars'}</div>
          <div className="ad-custom-title">{ad.title}</div>
          <div className="ad-custom-desc">{ad.desc}</div>
          <div className="ad-custom-cta">{ad.cta}</div>
        </div>
      </a>
    </div>
  );
}

// A paid ad from a merchant (approved in Admin). Counted as a view when it is on screen and as a click when tapped.
function MerchantCard({ ad, placement }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') { trackMerchantAd(ad.id, 'view', placement); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { trackMerchantAd(ad.id, 'view', placement); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [ad.id, placement]);
  const ext = /^https?:/i.test(ad.link || '');
  return (
    <div ref={ref}>
      <a className="ad-custom-card" href={ad.link || '/market'} {...(ext ? { target: '_blank', rel: 'noopener sponsored' } : {})} aria-label={`Sponsored: ${ad.title}`} onClick={() => trackMerchantAd(ad.id, 'click', placement)}>
        {ad.image ? <img className="ad-custom-img" src={ad.image} alt="" loading="lazy" /> : <div className="ad-custom-img-placeholder">{String(ad.title || 'A').slice(0, 1).toUpperCase()}</div>}
        <div className="ad-custom-body">
          <div className="ad-custom-badge">Sponsored{ad.sponsor ? ` by ${ad.sponsor}` : ''}</div>
          <div className="ad-custom-title">{ad.title}</div>
          {ad.desc && <div className="ad-custom-desc">{ad.desc}</div>}
          <div className="ad-custom-cta">{ad.cta}</div>
        </div>
      </a>
    </div>
  );
}

function NativeBox({ unit, placement, examType }) {
  const ref = useRef(null);
  const seen = useRef(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    return observeAdElement(ref.current, `${placement}-adsterra`, 'adsterra', examType, '');
  }, [placement, examType]);
  return <div ref={ref} className="ad-publisher-box"><AdsterraNative unit={unit} onShown={() => { seen.current = true; }} /></div>;
}

// placement: 'learn' | 'results'. The admin decides if/where these appear (Admin → Ads).
export default function AdSection({ slot = 0, placement = 'learn', examType, email }) {
  const cfg = useAdsConfig();
  const [mine, setMine] = useState([]);
  useEffect(() => () => flushAdAnalytics(), []);
  useEffect(() => {
    let on = true;
    fetchMerchantAds(placement, examType, 4).then((a) => { if (on) setMine(a); });
    return () => { on = false; };
  }, [placement, examType]);

  // Approved merchant ads come first and show even when the admin's own promos are switched off.
  if (mine.length && !(cfg.hideForPremium && email && isPremium(email))) {
    return (
      <div className="ad-section-wrapper" role="complementary" aria-label="Sponsored">
        <div className="ad-section-label">Sponsored</div>
        <MerchantCard ad={mine[Math.abs(slot) % mine.length]} placement={placement} />
      </div>
    );
  }
  if (!adsOn(cfg, 'app')) return null;
  if (cfg.hideForPremium && email && isPremium(email)) return null;
  if (placement === 'learn' && !(cfg.app.learn && cfg.app.learn.enabled)) return null;
  if (placement === 'results' && !cfg.app.results) return null;

  const native = cfg.units && cfg.units.native;
  const useNative = native && native.enabled && native.src && native.containerId;
  if (!useNative && !cfg.app.house) return null;

  return (
    <div className="ad-section-wrapper" role="complementary" aria-label="Advertisement">
      <div className="ad-section-label">Advertisement</div>
      {useNative
        ? <NativeBox unit={native} placement={placement} examType={examType} />
        : <HouseCard slot={slot} placement={placement} examType={examType} own={(cfg.ownAds || []).filter((o) => o.enabled)} />}
    </div>
  );
}
