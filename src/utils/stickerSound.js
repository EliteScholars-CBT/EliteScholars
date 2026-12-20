// Sticker sounds, made in the browser with the Web Audio API (no audio files to download).
// Each sticker gets a short sound that matches its mood: cheer, love, zap, cash, sad, alarm, idea, sleepy, yum or a plain pop.
import { stickerById } from './stickerArt';

const KEY = 'es_sticker_sound';
let ctx = null;
let last = 0;

export const soundOn = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; } };
export const setSoundOn = (on) => { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* ignore */ } };

// Call from a tap so phones allow sound afterwards.
export function unlockAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { /* ignore */ }
}

function tone(freq, start, dur, { type = 'sine', vol = 0.18, to = null, lp = 0 } = {}) {
  const t0 = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  let node = o;
  if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f); node = f; }
  node.connect(g); g.connect(ctx.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

function noise(start, dur, vol = 0.1, from = 800, to = 4000) {
  const t0 = ctx.currentTime + start;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9;
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(g); g.connect(ctx.destination);
  s.start(t0); s.stop(t0 + dur + 0.05);
}

const SOUNDS = {
  pop: () => { tone(420, 0, 0.12, { to: 900, type: 'sine', vol: 0.2 }); },
  cheer: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, { type: 'triangle', vol: 0.16 })); tone(1568, 0.38, 0.35, { type: 'sine', vol: 0.1 }); noise(0.36, 0.3, 0.05, 3000, 7000); },
  love: () => { tone(659, 0, 0.22, { vol: 0.16 }); tone(880, 0.16, 0.35, { vol: 0.16 }); tone(1319, 0.2, 0.3, { vol: 0.06 }); },
  zap: () => { tone(180, 0, 0.28, { type: 'sawtooth', to: 1400, vol: 0.1, lp: 2500 }); noise(0, 0.3, 0.09, 600, 5000); },
  cash: () => { tone(1319, 0, 0.18, { type: 'square', vol: 0.07 }); tone(1760, 0.1, 0.5, { type: 'square', vol: 0.07 }); tone(2637, 0.1, 0.4, { vol: 0.07 }); },
  sad: () => { tone(392, 0, 0.35, { type: 'sawtooth', to: 370, vol: 0.09, lp: 900 }); tone(349, 0.36, 0.35, { type: 'sawtooth', to: 330, vol: 0.09, lp: 900 }); tone(294, 0.72, 0.6, { type: 'sawtooth', to: 220, vol: 0.09, lp: 800 }); },
  alarm: () => { tone(880, 0, 0.11, { type: 'square', vol: 0.07 }); tone(880, 0.16, 0.11, { type: 'square', vol: 0.07 }); tone(1100, 0.32, 0.18, { type: 'square', vol: 0.07 }); },
  idea: () => { tone(1568, 0, 0.5, { vol: 0.14 }); tone(2349, 0.02, 0.4, { vol: 0.07 }); },
  ask: () => { tone(440, 0, 0.14, { type: 'triangle', vol: 0.15 }); tone(660, 0.14, 0.26, { type: 'triangle', vol: 0.15 }); },
  sleepy: () => { tone(520, 0, 0.7, { to: 260, vol: 0.12 }); tone(390, 0.35, 0.7, { to: 200, vol: 0.08 }); },
  yum: () => { tone(500, 0, 0.09, { to: 800, vol: 0.18 }); tone(560, 0.14, 0.09, { to: 900, vol: 0.18 }); tone(700, 0.28, 0.14, { to: 1100, vol: 0.18 }); },
  laugh: () => { [0, 0.11, 0.22, 0.33].forEach((s, i) => tone(520 + (i % 2) * 90, s, 0.09, { type: 'triangle', to: 380, vol: 0.14 })); },
  clap: () => { [0, 0.14, 0.28, 0.42].forEach((s) => noise(s, 0.08, 0.16, 1500, 3500)); },
  boing: () => { tone(220, 0, 0.35, { to: 700, type: 'sine', vol: 0.2 }); tone(700, 0.3, 0.2, { to: 300, vol: 0.12 }); },
};

const BY_PROP = {
  trophy: 'cheer', party: 'cheer', crown: 'cheer', sparkles: 'cheer', gift: 'cheer', rays: 'cheer', flag: 'cheer', ball: 'cheer',
  hearts: 'love', flames: 'zap', bolt: 'zap', money: 'cash',
  tears: 'sad', rain: 'sad', sweat: 'sad', anger: 'alarm', exclaim: 'alarm', clock: 'alarm',
  bulb: 'idea', question: 'ask', book: 'ask', pencil: 'ask', pad: 'ask', lock: 'ask',
  zzz: 'sleepy', moon: 'sleepy', coffee: 'sleepy', sun: 'pop', phones: 'pop', phone: 'pop', plane: 'boing', car: 'boing',
  jollof: 'yum', burger: 'yum', drink: 'yum',
};
const BY_MOUTH = { wail: 'sad', frown: 'sad', gasp: 'alarm', tongue: 'laugh', grin: 'cheer' };

const EMOJI_SOUND = [
  [/😂|🤣|😆|😹/u, 'laugh'], [/😭|😢|😞|😔|💔/u, 'sad'], [/❤|😍|🥰|😘|💕|💖/u, 'love'], [/🔥|⚡/u, 'zap'], [/👏|🙌/u, 'clap'],
  [/🎉|🥳|🏆|🎊|💯|🤩|✨/u, 'cheer'], [/💰|🤑|💵/u, 'cash'], [/😴|💤/u, 'sleepy'], [/😱|😡|🤬|⚠/u, 'alarm'], [/💡/u, 'idea'], [/🍔|🍕|🍗|😋|🍚/u, 'yum'],
];

export function soundFor(text) {
  const t = String(text || '');
  if (t.startsWith('st:')) {
    const s = stickerById(t.slice(3));
    if (!s) return 'pop';
    if (BY_PROP[s.prop]) return BY_PROP[s.prop];
    if (BY_MOUTH[s.mouth]) return BY_MOUTH[s.mouth];
    return s.anim === 'bounce' ? 'boing' : 'pop';
  }
  const hit = EMOJI_SOUND.find(([re]) => re.test(t));
  return hit ? hit[1] : 'pop';
}

// Plays the sound for a sticker message (its text, such as "st:es-win" or an emoji). Stays quiet if sound is switched off.
export function playStickerSound(text) {
  if (!soundOn()) return;
  const now = Date.now();
  if (now - last < 350) return;
  last = now;
  try {
    unlockAudio();
    if (!ctx) return;
    (SOUNDS[soundFor(text)] || SOUNDS.pop)();
  } catch { /* sound is a nicety, never break the chat */ }
}
