// Replaces the browser's plain alert / confirm / prompt with Elite Scholars dialogs.
// confirm() and prompt() must answer instantly, so the first call answers "no" and shows our dialog;
// when the person approves, the click that started it is repeated and the repeated call gets the approved answer.
let lastTarget = null;
let lastAt = 0;
let approvals = {};
let replaying = false;
let openedDuringReplay = false;
let queue = [];
let showing = false;

const keyOf = (kind, msg) => `${kind}|${String(msg == null ? '' : msg)}`;

function labelFor(msg, kind) {
  const m = String(msg).toLowerCase();
  if (kind === 'prompt') return 'Continue';
  if (/sign out|log ?out/.test(m)) return 'Sign out';
  if (/delete|remove|discard|erase|clear/.test(m)) return 'Yes, continue';
  if (/leave|quit|exit/.test(m)) return 'Leave';
  if (/suspend|block|ban|revoke|reject|decline/.test(m)) return 'Yes, continue';
  return 'Confirm';
}
const isDanger = (msg) => /delete|remove|discard|erase|sign out|log ?out|suspend|block|ban|revoke|reject|leave|cannot be undone|permanent/i.test(String(msg));
const titleFor = (msg, kind) => {
  const m = String(msg);
  if (kind === 'alert') return 'Heads up';
  if (kind === 'prompt') return 'Enter details';
  if (/sign out|log ?out/i.test(m)) return 'Sign out?';
  if (/delete|remove|erase/i.test(m)) return 'Are you sure?';
  if (/leave|quit|exit/i.test(m)) return 'Leave this page?';
  return 'Please confirm';
};

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

function next() {
  if (showing || !queue.length) return;
  showing = true;
  const d = queue.shift();
  const prevFocus = document.activeElement;
  const wrap = el('div', 'esd-wrap');
  const back = el('div', 'esd-back');
  const box = el('div', 'esd-modal' + (d.danger ? ' esd-danger' : ''));
  box.setAttribute('role', d.kind === 'alert' ? 'alertdialog' : 'dialog');
  box.setAttribute('aria-modal', 'true');
  const ic = el('div', 'esd-ic', d.kind === 'alert' ? 'i' : d.danger ? '!' : '?');
  const h = el('h3', 'esd-title', d.title);
  const p = el('p', 'esd-msg', d.message);
  box.append(ic, h, p);
  let input = null;
  if (d.kind === 'prompt') {
    const long = String(d.def || '').length > 60 || /\n|reason|note|message|describe/i.test(d.message);
    input = long ? el('textarea', 'esd-input') : el('input', 'esd-input');
    if (!long) input.type = 'text';
    if (long) input.rows = 4;
    input.value = d.def == null ? '' : String(d.def);
    box.append(input);
  }
  const row = el('div', 'esd-row');
  let cancel = null;
  if (d.kind !== 'alert') { cancel = el('button', 'esd-btn esd-no', 'Cancel'); cancel.type = 'button'; row.append(cancel); }
  const ok = el('button', 'esd-btn esd-yes', d.kind === 'alert' ? 'OK' : d.okLabel);
  ok.type = 'button';
  row.append(ok);
  box.append(row);
  wrap.append(back, box);
  document.body.append(wrap);
  requestAnimationFrame(() => wrap.classList.add('esd-in'));
  const finish = (accepted) => {
    document.removeEventListener('keydown', onKey, true);
    wrap.remove();
    showing = false;
    try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) { /* ignore */ }
    if (d.kind !== 'alert') {
      if (accepted) {
        approvals[d.key] = d.kind === 'prompt' ? (input ? input.value : '') : true;
        replay(d.target);
      } else { approvals = {}; }
    }
    next();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
    else if (e.key === 'Enter' && !(input && input.tagName === 'TEXTAREA') && e.target !== cancel) { e.preventDefault(); e.stopPropagation(); finish(true); }
  };
  document.addEventListener('keydown', onKey, true);
  ok.addEventListener('click', () => finish(true));
  if (cancel) cancel.addEventListener('click', () => finish(false));
  back.addEventListener('click', () => { if (d.kind === 'alert') finish(true); else finish(false); });
  setTimeout(() => { (input || ok).focus(); if (input && input.select) input.select(); }, 30);
}

function replay(target) {
  if (!target || !document.contains(target)) { approvals = {}; return; }
  replaying = true; openedDuringReplay = false;
  try { target.click(); } catch (e) { /* ignore */ }
  replaying = false;
  if (!openedDuringReplay) approvals = {};
}

function ask(kind, message, def) {
  const key = keyOf(kind, message);
  if (kind !== 'alert' && Object.prototype.hasOwnProperty.call(approvals, key)) {
    const v = approvals[key];
    return kind === 'prompt' ? v : true;
  }
  const fresh = lastTarget && Date.now() - lastAt < 30000 && document.contains(lastTarget);
  if (kind !== 'alert' && !fresh) {
    // No click to repeat (e.g. a timer): fall back to the browser's own box rather than silently doing nothing.
    return kind === 'prompt' ? window.__nativePrompt(message, def) : window.__nativeConfirm(message);
  }
  if (replaying) openedDuringReplay = true;
  queue.push({ kind, message: String(message == null ? '' : message), def, key, target: lastTarget, danger: kind === 'confirm' && isDanger(message), okLabel: labelFor(message, kind), title: titleFor(message, kind) });
  next();
  return kind === 'prompt' ? null : kind === 'confirm' ? false : undefined;
}

export function installNativeDialogs() {
  if (typeof window === 'undefined' || window.__esDialogs) return;
  window.__esDialogs = true;
  window.__nativeConfirm = window.confirm.bind(window);
  window.__nativePrompt = window.prompt.bind(window);
  document.addEventListener('click', (e) => {
    if (replaying) return;
    const t = e.target;
    if (t && t.closest && t.closest('.esd-wrap')) return;
    if (e.isTrusted === false && !replaying) return;
    lastTarget = t; lastAt = Date.now();
  }, true);
  window.alert = (m) => ask('alert', m);
  window.confirm = (m) => ask('confirm', m);
  window.prompt = (m, d) => ask('prompt', m, d);
}
