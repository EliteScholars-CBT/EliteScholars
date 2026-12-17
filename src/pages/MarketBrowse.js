// The marketplace home: search, categories and the listings grid (sponsored listings first, marked as such).
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { naira, Stars } from '../utils/mkui';
import { MkIcon, GROUPS, ALL_CATEGORIES, groupOf } from '../utils/mkcats';
import { adInterests, guessExam, noteShopInterest, trackMerchantAd } from '../utils/adTargeting';

const get = (route, qs = '') => fetch(`/api/data?route=${route}${qs}`).then((r) => r.json()).catch(() => ({ success: false, error: 'Network problem. Check your connection and try again.' }));
const TYPE = { digital: 'Digital', service: 'Service', physical: 'Physical' };

const QUICK = [['CV writing', 'career', 'CV & resume writing'], ['Clothes', 'fashion', ''], ['Phones & gadgets', 'tech', ''], ['Logos & design', 'creative', ''], ['Past questions', 'study', 'Past questions'], ['Hostel essentials', 'campus', 'Hostel & room essentials']];

// A sponsored card can carry up to 3 pictures that take turns.
function RotImg({ src, extra }) {
  const list = extra && extra.length ? extra : (src ? [src] : []);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (list.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % list.length), 10000);
    return () => clearInterval(t);
  }, [list.length]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!list.length) return null;
  return list.map((u, k) => <img key={u} src={u} alt="" loading="lazy" style={{ opacity: k === i % list.length ? 1 : 0, transition: 'opacity .6s' }} />);
}

export default function MarketBrowse() {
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
      const exam = guessExam();
      get('market/list', `&q=${encodeURIComponent(q)}&type=${type}&sort=${sort}&exam=${exam}&interests=${encodeURIComponent(adInterests(exam).join(','))}`).then((r) => {
        const list = r.items || [];
        list.filter((x) => x.sponsored && x.adId).forEach((x) => trackMerchantAd(x.adId, 'view', 'market'));
        setItems(list);
      });
    }, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [q, type, sort]);
  const jump = () => setTimeout(() => results.current && results.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  const pick = (gid, c = '') => { setGroup(gid); setCat(c); if (c) noteShopInterest(c); jump(); };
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
    {g && <div className="mkx-sub"><button type="button" className={!cat ? 'on' : ''} onClick={() => setCat('')}>All {g.label.toLowerCase()}</button>{g.cats.map((c) => <button key={c} type="button" className={cat === c ? 'on' : ''} onClick={() => { setCat(c); noteShopInterest(c); }}>{c}</button>)}</div>}

    {items === null ? <div className="mkx-grid">{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <div key={k} className="mkx-skel" />)}</div>
      : shown.length ? <div className="mkx-grid">{shown.map((i, k) => { const gr = groupOf(i.category); const top = i.rating >= 4.5 && i.ratingCount >= 3; return (
        <Link key={i.id} to={`/market/${i.id}`} className="mkx-card" onClick={() => { if (i.sponsored && i.adId) trackMerchantAd(i.adId, 'click', 'market'); }} style={{ '--a': gr.from, '--b': gr.to, animationDelay: `${Math.min(k, 12) * 45}ms` }}>
          <div className="mkx-img">{i.image || (i.adImages && i.adImages.length) ? <RotImg src={i.image} extra={i.adImages} /> : <MkIcon n={gr.id} size={54} />}
            <span className={`mkx-badge ${top || i.sponsored ? 'gold' : ''}`}>{i.sponsored ? 'Sponsored' : top ? 'Top rated' : TYPE[i.type]}</span>{!i.inStock && <span className="mkx-badge out">Sold out</span>}</div>
          <div className="mkx-body"><span className="cat">{i.category}</span><h4>{i.title}</h4>
            <div className="mkx-by">{i.merchant && i.merchant.name}</div><Stars v={i.rating} count={i.ratingCount} />
            <div className="mkx-foot"><span className="mk-price">{naira(i.price)}</span><span className="mk-chip">{TYPE[i.type]}</span></div></div>
        </Link>); })}</div>
      : filtering ? <div className="mkx-empty"><div className="eic"><MkIcon n="search" size={28} /></div><h3>Nothing here yet</h3><p>No listings match what you picked. Try another category or clear the filters.</p><button type="button" className="mk-btn" onClick={() => { setQ(''); setType(''); setGroup(''); setCat(''); }}>Clear filters</button></div>
      : <div className="mkx-empty"><div className="eic"><MkIcon n="store" size={30} /></div><h3>The first shops are opening soon</h3><p>Sellers are setting up their listings right now. Clothes, gadgets, CVs, designs and study materials will show up here as soon as our team approves them.</p><Link className="mk-btn" to="/merchants">Open your own shop</Link></div>}

    <div className="mkx-sell"><div><h3>Have something students want?</h3><p>Open a free shop on Elite Scholars. You keep 90% of every sale.</p></div><Link className="mk-btn" to="/merchants">Become a seller</Link></div>
  </>);
}
