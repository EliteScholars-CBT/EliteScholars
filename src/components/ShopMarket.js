// Marketplace pieces shown inside the Shop (the public /shop page and the in-app Elite Shop),
// so books, the marketplace and order tracking all live in one place.
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSessionToken } from '../utils/sessionFetch';
import { STAGES, LABEL } from './OrderTrack';
import '../styles/shop-market.css';

const naira = (n) => `₦${Number(n || 0).toLocaleString('en-NG')}`;
const getJson = (route, qs = '') => fetch(`/api/data?route=${route}${qs}`).then((r) => r.json()).catch(() => ({ success: false }));

const TAB_LIST = [['shop-books', 'Study books'], ['shop-market', 'Marketplace'], ['shop-orders', 'My orders & tracking']];

// Pills that scroll to their section (smoothly, also inside the app's own scroll area) and show which one you are on.
export function ShopTabs() {
  const ref = useRef(null);
  const [on, setOn] = useState('shop-books');
  const [pub, setPub] = useState(false);
  useEffect(() => { if (ref.current) setPub(!!ref.current.closest('.shp-main')); }, []);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const els = TAB_LIST.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    const seen = {};
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { seen[e.target.id] = e.isIntersecting ? e.boundingClientRect.top : null; });
      const vis = Object.entries(seen).filter(([, t]) => t !== null).sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]));
      if (vis.length) setOn(vis[0][0]);
    }, { rootMargin: '-20% 0px -55% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    setOn(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div ref={ref} className={`shm-tabs ${pub ? 'shm-pub' : 'shm-app'}`} role="navigation" aria-label="Shop sections">
      {TAB_LIST.map(([id, label]) => <a key={id} href={`#${id}`} className={on === id ? 'on' : ''} aria-current={on === id ? 'true' : undefined} onClick={(e) => go(e, id)}>{label}</a>)}
    </div>
  );
}

export function MarketStrip({ limit = 8 }) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    let off = false;
    getJson('market/list', '&sort=popular').then((j) => { if (!off) setItems((j && j.items) || []); });
    return () => { off = true; };
  }, []);
  const shown = (items || []).slice(0, limit);
  return (
    <section className="shm-sec" id="shop-market">
      <div className="shm-head">
        <div><h2>Marketplace</h2><p>Clothes, gadgets, CV writing, designs and more from checked student sellers.</p></div>
        <Link to="/market" className="shm-link">Browse all</Link>
      </div>
      {items === null ? <div className="shm-note">Loading the marketplace…</div>
        : shown.length ? (
          <div className="shm-grid">
            {shown.map((i) => (
              <Link key={i.id} to={`/market/${i.id}`} className="shm-card">
                <div className="shm-img">{i.image ? <img src={i.image} alt="" loading="lazy" /> : <span>{String(i.title || '?').charAt(0).toUpperCase()}</span>}</div>
                <div className="shm-body">
                  <div className="shm-t">{i.title}</div>
                  <div className="shm-by">{i.merchant && i.merchant.name}</div>
                  <div className="shm-price">{naira(i.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        ) : <div className="shm-note">The first shops are opening soon. <Link to="/merchants">Become a seller</Link></div>}
    </section>
  );
}

function Dots({ o }) {
  const list = STAGES[o.type] || STAGES.digital;
  const cur = Math.max(0, list.indexOf(o.stage || 'paid'));
  return (
    <ol className="shm-dots" aria-label="Order progress">
      {list.map((s, i) => <li key={s} className={i < cur ? 'done' : i === cur ? 'now' : ''}><i />{LABEL[s]}</li>)}
    </ol>
  );
}

export function OrdersStrip() {
  const signedIn = !!getSessionToken();
  const [orders, setOrders] = useState(signedIn ? null : []);
  useEffect(() => {
    if (!signedIn) return undefined;
    let off = false;
    getJson('market/my-orders').then((j) => { if (!off) setOrders(j && j.success ? j.orders || [] : []); });
    return () => { off = true; };
  }, [signedIn]);
  const paid = (orders || []).filter((o) => o.status === 'paid').slice(0, 4);
  return (
    <section className="shm-sec" id="shop-orders">
      <div className="shm-head">
        <div><h2>My orders and tracking</h2><p>See where everything you bought on the marketplace is, from paid to delivered.</p></div>
        <Link to="/market/orders" className="shm-link">All orders</Link>
      </div>
      {!signedIn ? <div className="shm-note">Sign in to see your orders. <Link to="/market/orders">Sign in</Link></div>
        : orders === null ? <div className="shm-note">Loading your orders…</div>
          : paid.length ? (
            <div className="shm-orders">
              {paid.map((o) => (
                <Link key={o.id} to="/market/orders" className="shm-ord">
                  <div className="shm-ord-top"><b>{o.title}</b><span className={`shm-chip ${o.stage === 'delivered' ? 'ok' : ''}`}>{LABEL[o.stage] || 'Order placed'}</span></div>
                  <div className="shm-by">{o.seller} · {naira(o.amount)}</div>
                  <Dots o={o} />
                </Link>
              ))}
            </div>
          ) : <div className="shm-note">No marketplace orders yet. When you buy something, you can follow it here.</div>}
    </section>
  );
}
