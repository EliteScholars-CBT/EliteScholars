// Student marketplace: /market (browse), /market/:id (item), /market/orders (my purchases + ratings).
// Students pay Elite Scholars; the seller is paid from the platform. Listings are reviewed before they appear here.
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getSessionToken } from '../utils/sessionFetch';
import { Ic, naira, dt, Stars, useToast } from '../utils/mkui';
import { Steps, LABEL } from '../components/OrderTrack';
import { MkIcon, GROUPS, ALL_CATEGORIES, groupOf } from '../utils/mkcats';
import '../styles/merchant.css';
import '../styles/market.css';

const get = (route, qs = '') => fetch(`/api/data?route=${route}${qs}`).then((r) => r.json()).catch(() => ({ success: false, error: 'Network problem. Check your connection and try again.' }));
const post = (route, body) => fetch(`/api/data?route=${route}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json()).catch(() => ({ success: false, error: 'Network problem. Check your connection and try again.' }));
const TYPE = { digital: 'Digital', service: 'Service', physical: 'Physical' };

function Top() {
  return (
    <nav className="mk-nav">
      <Link to="/" className="mk-brand"><img src="/android-chrome-192x192.png" alt="" width="34" height="34" />Elite<b>Scholars</b></Link>
      <div className="mk-navlinks"><Link className="mk-btn ghost sm" to="/market/orders">My orders</Link><Link className="mk-btn sm" to="/merchants">Sell on Elite Scholars</Link></div>
    </nav>
  );
}

const QUICK = [['CV writing', 'career', 'CV & resume writing'], ['Clothes', 'fashion', ''], ['Phones & gadgets', 'tech', ''], ['Logos & design', 'creative', ''], ['Past questions', 'study', 'Past questions'], ['Hostel essentials', 'campus', 'Hostel & room essentials']];

function Browse() {
  const [items, setItems] = useState(null);
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [group, setGroup] = useState('');
  const [cat, setCat] = useState('');
  const [sort, setSort] = useState('popular');
  const results = useRef(null);
  useEffect(() => { try { document.title = 'Marketplace | Elite Scholars'; } catch { /* ignore */ } }, []);
  useEffect(() => {
    const t = setTimeout(() => {
      get('market/list', `&q=${encodeURIComponent(q)}&type=${type}&sort=${sort}`).then((r) => setItems(r.items || []));
    }, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [q, type, sort]);
  const jump = () => setTimeout(() => results.current && results.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  const pick = (gid, c = '') => { setGroup(gid); setCat(c); jump(); };
  const g = GROUPS.find((x) => x.id === group);
  const shown = (items || []).filter((i) => (cat ? i.category === cat : g ? g.cats.includes(i.category) : true));
  const ticker = [...ALL_CATEGORIES, ...ALL_CATEGORIES];
  const filtering = !!(q || type || group || cat);
  return (<>
    <header className="mkx-hero">
      <div className="mkx-float f1"><MkIcon n="career" /><span>CVs & career</span></div>
      <div className="mkx-float f2"><MkIcon n="fashion" /><span>Fashion</span></div>
      <div className="mkx-float f3"><MkIcon n="creative" /><span>Design</span></div>
      <div className="mkx-float f4"><MkIcon n="tech" /><span>Gadgets</span></div>
      <span className="mk-pill rise">Elite Scholars Marketplace</span>
      <h1 className="rise d1">Buy and sell what <em>students need</em></h1>
      <p className="rise d2">Clothes, gadgets, CV writing, designs, study materials and more. Every seller and every listing is checked by Elite Scholars.</p>
      <form className="mkx-search rise d3" onSubmit={(e) => { e.preventDefault(); jump(); }}>
        <input placeholder="Search for anything, e.g. CV, sneakers, laptop bag" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the marketplace" />
        <button type="submit"><MkIcon n="search" size={18} /><span>Search</span></button>
      </form>
      <div className="mkx-quick rise d4">{QUICK.map(([l, gid, c]) => <button key={l} type="button" onClick={() => pick(gid, c)}>{l}</button>)}</div>
    </header>

    <div className="mkx-ticker" aria-hidden="true"><div className="mkx-ticker-in">{ticker.map((c, i) => <span key={i}><MkIcon n={groupOf(c).id} size={15} />{c}</span>)}</div></div>

    <div className="mkx-h"><div><h2>Shop by category</h2><p>Pick a category to see what sellers are offering.</p></div></div>
    <div className="mkx-tiles">{GROUPS.map((x, i) => (
      <button key={x.id} type="button" className={`mkx-tile ${group === x.id ? 'on' : ''}`} style={{ '--a': x.from, '--b': x.to, animationDelay: `${i * 70}ms` }} onClick={() => pick(group === x.id ? '' : x.id)}>
        <span className="ic"><MkIcon n={x.id} size={24} /></span><span><b>{x.label}</b><small>{x.tag}</small></span>
      </button>))}</div>

    <div className="mkx-trust">
      <div><span className="ti"><MkIcon n="shield" /></span><p style={{ margin: 0 }}><b>Checked before it goes live</b><span>Our team reviews every seller and every listing.</span></p></div>
      <div><span className="ti"><MkIcon n="lock" /></span><p style={{ margin: 0 }}><b>You pay Elite Scholars</b><span>Secure payment. The seller is paid after you receive your order.</span></p></div>
      <div><span className="ti"><MkIcon n="star" /></span><p style={{ margin: 0 }}><b>Real student ratings</b><span>Only buyers who received an order can leave a review.</span></p></div>
    </div>

    <div className="mkx-h" ref={results}><div><h2>{cat || (g ? g.label : q ? 'Search results' : 'Everything on the marketplace')}</h2><p>{items === null ? 'Loading…' : `${shown.length} ${shown.length === 1 ? 'listing' : 'listings'}`}</p></div></div>
    <div className="mkx-bar">
      <div className="mk-filter">{[['', 'All'], ['physical', 'Physical items'], ['digital', 'Digital'], ['service', 'Services']].map(([k, v]) => <button key={k} type="button" className={type === k ? 'on' : ''} onClick={() => setType(k)}>{v}</button>)}</div>
      {filtering && <button type="button" className="mk-btn ghost sm" onClick={() => { setQ(''); setType(''); setGroup(''); setCat(''); }}>Clear filters</button>}
      <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort"><option value="popular">Most popular</option><option value="rating">Top rated</option><option value="new">Newest</option><option value="price_low">Price: low to high</option><option value="price_high">Price: high to low</option></select>
    </div>
    {g && <div className="mkx-sub"><button type="button" className={!cat ? 'on' : ''} onClick={() => setCat('')}>All {g.label.toLowerCase()}</button>{g.cats.map((c) => <button key={c} type="button" className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>}

    {items === null ? <div className="mkx-grid">{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <div key={k} className="mkx-skel" />)}</div>
      : shown.length ? <div className="mkx-grid">{shown.map((i, k) => { const gr = groupOf(i.category); const top = i.rating >= 4.5 && i.ratingCount >= 3; return (
        <Link key={i.id} to={`/market/${i.id}`} className="mkx-card" style={{ '--a': gr.from, '--b': gr.to, animationDelay: `${Math.min(k, 12) * 45}ms` }}>
          <div className="mkx-img">{i.image ? <img src={i.image} alt="" loading="lazy" /> : <MkIcon n={gr.id} size={54} />}
            <span className={`mkx-badge ${top ? 'gold' : ''}`}>{top ? 'Top rated' : TYPE[i.type]}</span>{!i.inStock && <span className="mkx-badge out">Sold out</span>}</div>
          <div className="mkx-body"><span className="cat">{i.category}</span><h4>{i.title}</h4>
            <div className="mkx-by">{i.merchant && i.merchant.name}</div><Stars v={i.rating} count={i.ratingCount} />
            <div className="mkx-foot"><span className="mk-price">{naira(i.price)}</span><span className="mk-chip">{TYPE[i.type]}</span></div></div>
        </Link>); })}</div>
      : filtering ? <div className="mkx-empty"><div className="eic"><MkIcon n="search" size={28} /></div><h3>Nothing here yet</h3><p>No listings match what you picked. Try another category or clear the filters.</p><button type="button" className="mk-btn" onClick={() => { setQ(''); setType(''); setGroup(''); setCat(''); }}>Clear filters</button></div>
      : <div className="mkx-empty"><div className="eic"><MkIcon n="store" size={30} /></div><h3>The first shops are opening soon</h3><p>Sellers are setting up their listings right now. Clothes, gadgets, CVs, designs and study materials will show up here as soon as our team approves them.</p><Link className="mk-btn" to="/merchants">Open your own shop</Link></div>}

    <div className="mkx-sell"><div><h3>Have something students want?</h3><p>Open a free shop on Elite Scholars. You keep 90% of every sale.</p></div><Link className="mk-btn" to="/merchants">Become a seller</Link></div>
  </>);
}

function Checkout({ item, onClose, onPay, busy, err }) {
  const [f, setF] = useState({ phone: '', address: '', note: '' });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  return (
    <div className="mk-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mk-sheet" style={{ maxWidth: 480 }} role="dialog" aria-modal="true" aria-label="Checkout">
        <h2>Checkout</h2><p style={{ color: 'var(--sub)', marginTop: 0 }}>{item.title} · <b style={{ color: 'var(--gold)' }}>{naira(item.price)}</b></p>
        {err && <div className="mk-err" role="alert">{err}</div>}
        {item.type !== 'digital' && <label className="mk-f">Phone number <small>The seller uses this to reach you</small><input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>}
        {item.type === 'physical' && <label className="mk-f">Delivery address<textarea value={f.address} onChange={set('address')} maxLength={300} style={{ minHeight: 70 }} /></label>}
        {item.type !== 'digital' && <label className="mk-f">Note to the seller <small>Optional</small><input value={f.note} onChange={set('note')} maxLength={300} /></label>}
        <div className="mk-note" style={{ marginBottom: 14 }}>You pay Elite Scholars securely with Flutterwave. {item.type === 'digital' ? 'Your download unlocks right after payment.' : 'The seller is only paid once they mark your order delivered.'}</div>
        <div className="mk-acts" style={{ justifyContent: 'flex-end' }}><button type="button" className="mk-btn ghost" onClick={onClose}>Cancel</button><button type="button" className="mk-btn" disabled={busy} onClick={() => onPay(f)}>{busy ? 'Opening payment…' : `Pay ${naira(item.price)}`}</button></div>
      </div>
    </div>
  );
}

function Item({ id }) {
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const [d, setD] = useState(null);
  const [miss, setMiss] = useState(false);
  const [co, setCo] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => { get('market/item', `&id=${encodeURIComponent(id)}`).then((r) => { if (r.success) { setD(r); try { document.title = `${r.item.title} | Elite Scholars Marketplace`; } catch { /* ignore */ } } else setMiss(true); }); }, [id]);

  const needSignIn = useCallback(() => { try { sessionStorage.setItem('es_next', `/market/${id}?buy=1`); } catch { /* ignore */ } nav('/app?src=shop'); }, [id, nav]);
  const start = useCallback(() => { if (!getSessionToken()) { needSignIn(); return; } setErr(''); setCo(true); }, [needSignIn]);
  useEffect(() => { if (d && sp.get('buy') === '1' && getSessionToken()) { setSp({}, { replace: true }); setCo(true); } }, [d]); // eslint-disable-line react-hooks/exhaustive-deps

  async function pay(f) {
    setBusy(true); setErr('');
    const r = await post('market/checkout', { id, ...f });
    if (r.success && r.paymentLink) { window.location.href = r.paymentLink; return; }
    if (r.code === 'AUTH') { needSignIn(); return; }
    setErr(r.error || 'Could not start the payment. Please try again.'); setBusy(false);
  }
  if (miss) return <div className="mk-empty">This item is not available. <Link to="/market" className="mk-btn sm">Back to the marketplace</Link></div>;
  if (!d) return <div className="mk-empty">Loading…</div>;
  const { item: i, seller, reviews } = d;
  return (<>
    <Link to="/market" style={{ color: 'var(--sub)', fontSize: 14, textDecoration: 'none' }}>← Back to the marketplace</Link>
    <div className="mkm-detail">
      <div>{i.image ? <img src={i.image} alt={i.title} style={{ width: '100%', borderRadius: 20, aspectRatio: '4/3', objectFit: 'cover' }} /> : <div className="mk-ph" style={{ borderRadius: 20, aspectRatio: '4/3' }}>No image</div>}
        <h2 style={{ marginTop: 22 }}>About this {i.type === 'service' ? 'service' : 'item'}</h2><p style={{ color: 'var(--sub)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{i.description}</p>
        {i.deliveryNote && <div className="mk-note"><b>Delivery:</b> {i.deliveryNote}</div>}
        <h2 style={{ marginTop: 26 }}>Student reviews</h2>{reviews.length ? reviews.map((r, k) => <div className="mkm-rev" key={k}><div style={{ display: 'flex', justifyContent: 'space-between' }}><b>{r.name}</b><span><Stars v={r.rating} /> <small style={{ color: 'var(--mute)' }}>{dt(r.at)}</small></span></div>{r.comment && <p>{r.comment}</p>}{r.reply && <div className="mkm-reply"><b>{seller.name}:</b> {r.reply}</div>}</div>) : <div className="mk-empty" style={{ textAlign: 'left', padding: '10px 0' }}>No reviews yet. Be the first after you buy.</div>}</div>
      <aside className="mkm-box"><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><span className="mk-chip">{i.typeLabel}</span><span className="mk-chip">{i.category}</span></div>
        <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.25 }}>{i.title}</h1><Stars v={i.rating} count={i.ratingCount} /><div className="mk-price" style={{ fontSize: 30 }}>{naira(i.price)}</div>
        <button type="button" className="mk-btn" disabled={!i.inStock} onClick={start}>{i.inStock ? 'Buy now' : 'Sold out'}</button>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8, color: 'var(--sub)', fontSize: 13.5 }}>
          <li><Ic n="shield" size={15} /> Reviewed by Elite Scholars before listing</li><li><Ic n="cash" size={15} /> Pay securely through Elite Scholars</li><li><Ic n="check" size={15} /> {i.type === 'digital' ? 'Instant access after payment' : 'Seller is paid after delivery'}</li>{i.type === 'physical' && i.stock != null && i.stock < 6 && <li style={{ color: 'var(--gold)' }}>Only {i.stock} left</li>}</ul>
        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, fontSize: 13.5 }}><b>{seller.name}</b><div style={{ color: 'var(--mute)' }}>On Elite Scholars since {dt(seller.since)} · {seller.sales} sale{seller.sales === 1 ? '' : 's'}</div>{seller.about && <p style={{ color: 'var(--sub)', margin: '6px 0 0' }}>{seller.about}</p>}</div></aside>
    </div>
    {co && <Checkout item={i} onClose={() => setCo(false)} onPay={pay} busy={busy} err={err} />}
  </>);
}

function Orders() {
  const [sp] = useSearchParams();
  const [orders, setOrders] = useState(null);
  const [auth, setAuth] = useState(true);
  const [rate, setRate] = useState({});
  const [toast, toastNode] = useToast();
  const load = useCallback(() => get('market/my-orders').then((r) => { if (r.success) setOrders(r.orders); else if (r.code === 'AUTH') setAuth(false); else setOrders([]); }), []);
  useEffect(() => { try { document.title = 'My orders | Elite Scholars Marketplace'; } catch { /* ignore */ } if (!getSessionToken()) { setAuth(false); return; } load(); }, [load]);
  // payment can take a moment to be confirmed: look again shortly if we just came back from paying
  useEffect(() => { if (sp.get('paid') === '1') { const t = setTimeout(load, 4000); return () => clearTimeout(t); } return undefined; }, [sp, load]);
  async function submit(o) {
    const x = rate[o.id] || {};
    const r = await post('market/review', { orderId: o.id, rating: x.rating, comment: x.comment });
    toast(r.success ? 'Thank you for your feedback.' : r.error || 'Could not save.'); if (r.success) load();
  }
  if (!auth) return <div className="mk-empty">Sign in to see your orders. <Link className="mk-btn sm" to="/app?src=shop" onClick={() => { try { sessionStorage.setItem('es_next', '/market/orders'); } catch { /* ignore */ } }}>Sign in</Link></div>;
  return (<>
    <h1 style={{ fontSize: 30, margin: '8px 0 6px' }}>My orders</h1>
    {sp.get('paid') === '1' && <div className="mk-okmsg">Payment received. Thank you! Your order will appear below in a moment.</div>}
    {sp.get('payment') === 'failed' && <div className="mk-err">We could not confirm that payment. If you were charged, it will appear here shortly; otherwise contact support.</div>}
    {orders === null ? <div className="mk-empty">Loading…</div> : orders.length ? <div style={{ display: 'grid', gap: 14 }}>{orders.map((o) => (
      <div className="mk-card" key={o.id} style={{ display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>{o.image ? <img src={o.image} alt="" style={{ width: 84, height: 64, objectFit: 'cover', borderRadius: 12 }} /> : null}<div style={{ flex: 1 }}><h3 style={{ margin: 0 }}>{o.title}</h3><div style={{ color: 'var(--mute)', fontSize: 13 }}>{o.seller} · {naira(o.amount)} · {dt(o.createdAt)}</div></div>
          <span className={`mk-chip ${o.status === 'refunded' ? 'bad' : o.fulfillment === 'pending' ? 'warn' : 'ok'}`}>{o.status === 'refunded' ? 'Refunded' : o.fulfillment === 'pending' ? (o.stage && o.stage !== 'paid' ? LABEL[o.stage] : 'Waiting for seller') : o.type === 'digital' ? 'Ready' : 'Delivered'}</span></div>
        {o.status === 'paid' && o.type !== 'digital' && <Steps type={o.type} stage={o.stage} events={o.tracking} createdAt={o.createdAt} code={o.trackingCode} />}
        {o.status === 'paid' && o.deliveryUrl && <a className="mk-btn" href={o.deliveryUrl} target="_blank" rel="noopener noreferrer" style={{ justifySelf: 'start' }}>Open my download</a>}
        {o.deliveryNote && <div className="mk-note">{o.deliveryNote}</div>}{o.merchantNote && <div className="mkm-reply"><b>Message from the seller:</b> {o.merchantNote}</div>}
        {o.sellerPhone && o.fulfillment === 'pending' && <div style={{ color: 'var(--sub)', fontSize: 13.5 }}>Seller contact: <b>{o.sellerPhone}</b></div>}
        {o.status === 'paid' && o.fulfillment !== 'pending' && (o.review ? <div style={{ color: 'var(--sub)', fontSize: 13.5 }}>You rated this <Stars v={o.review.rating} />{o.review.comment ? ` · “${o.review.comment}”` : ''}</div> : (
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 10 }}><b style={{ fontSize: 14 }}>How was it?</b>
            <div className="mk-rate">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} className={(rate[o.id] || {}).rating >= n ? 'on' : ''} onClick={() => setRate((r) => ({ ...r, [o.id]: { ...(r[o.id] || {}), rating: n } }))}>★</button>)}</div>
            <div style={{ display: 'flex', gap: 8 }}><input placeholder="Tell other students what you thought (optional)" maxLength={600} value={(rate[o.id] || {}).comment || ''} onChange={(e) => setRate((r) => ({ ...r, [o.id]: { ...(r[o.id] || {}), comment: e.target.value } }))} /><button type="button" className="mk-btn sm" disabled={!(rate[o.id] || {}).rating} onClick={() => submit(o)}>Submit</button></div></div>))}
      </div>))}</div> : <div className="mk-empty">You have not bought anything yet. <Link className="mk-btn sm" to="/market">Browse the marketplace</Link></div>}
    {toastNode}
  </>);
}

export default function Market() {
  const { id } = useParams();
  return (
    <div className="mk"><div className="mk-wrap" style={{ paddingBottom: 50 }}><Top />{!id ? <Browse /> : id === 'orders' ? <Orders /> : <Item id={id} />}<div className="mk-foot">© Elite Scholars · <a href="/terms">Terms</a> · <a href="/contact">Help</a></div></div></div>
  );
}
