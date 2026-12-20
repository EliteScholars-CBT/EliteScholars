import React, { useEffect, useRef, useState } from 'react';
import { fetchMedia } from '../utils/media';
import Icon from './Icon';

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
const BARS = Array.from({ length: 28 }, (_, i) => 5 + ((i * 7 + 3) % 11) * 1.6);

// A voice message: play / pause, moving bar and the length.  Pass `src` (a data URL) or `id` (a stored file).
export default function VoicePlayer({ id, src: given, secs = 0, mine }) {
  const [src, setSrc] = useState(given || '');
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(secs);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const a = useRef(null), wrap = useRef(null), want = useRef(false);
  useEffect(() => () => { try { a.current && a.current.pause(); } catch { /* ignore */ } }, []);
  // Download a stored voice note as soon as it scrolls into view, so a tap can play it straight away.
  // (Phones block sound that starts after a download finishes, which made voice notes look broken.)
  useEffect(() => {
    if (given || src || !id) return undefined;
    let dead = false;
    const go = () => fetchMedia(id).then((u) => { if (!dead && u) setSrc(u); });
    if (typeof IntersectionObserver === 'undefined' || !wrap.current) { go(); return () => { dead = true; }; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '200px' });
    io.observe(wrap.current);
    return () => { dead = true; io.disconnect(); };
  }, [id, given, src]);

  const toggle = async () => {
    setFail('');
    const el = a.current;
    if (!el) return;
    if (playing) { el.pause(); return; }
    if (!src) {
      // not downloaded yet: fetch it, then start as soon as it can play
      setBusy(true); want.current = true;
      const url = await fetchMedia(id);
      setBusy(false);
      if (!url) { want.current = false; setFail('Could not load this voice note. Check your connection and tap again.'); return; }
      setSrc(url);
      return;
    }
    document.querySelectorAll('audio.vn-audio').forEach((x) => { if (x !== el) try { x.pause(); } catch { /* ignore */ } });
    try { await el.play(); } catch { setFail('Could not play this voice note on this device.'); }
  };
  const pct = dur ? Math.min(1, pos / dur) : 0;
  return (
    <div className={`vn ${mine ? 'mine' : ''}`} ref={wrap}>
      <button type="button" className="vn-play" onClick={toggle} aria-label={playing ? 'Pause voice note' : 'Play voice note'}>{busy ? '…' : <Icon name={playing ? 'pause' : 'play'} size={18} />}</button>
      <div className="vn-wave" aria-hidden="true">{BARS.map((h, i) => <i key={i} className={i / BARS.length < pct ? 'on' : ''} style={{ height: h }} />)}</div>
      <span className="vn-time">{mmss(playing || pos ? pos : dur)}</span>
      {fail && <small className="vn-fail" role="alert">{fail}</small>}
      <audio ref={a} className="vn-audio" preload="auto" src={src || undefined}
        onCanPlay={() => { if (want.current) { want.current = false; const el = a.current; if (el) el.play().catch(() => setFail('Tap the play button again to hear it.')); } }}
        onError={() => { if (src) setFail('This voice note cannot be played on this device.'); setPlaying(false); }}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setPos(0); }}
        onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)} onLoadedMetadata={(e) => { const d = e.currentTarget.duration; if (isFinite(d) && d > 0) setDur(d); }} />
    </div>
  );
}
