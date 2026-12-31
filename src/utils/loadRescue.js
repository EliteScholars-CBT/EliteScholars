// If a screen stays on the loading spinner for too long (an old saved copy of the app trying to open a file that no longer
// exists after an update), clear the saved copies and reload once. Logins and progress are not touched.
const KEY = 'es_rescued_at';

async function clearAndReload() {
  try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
  try {
    if (navigator.serviceWorker) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
  } catch { /* ignore */ }
  try {
    if (window.caches) { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); }
  } catch { /* ignore */ }
  window.location.reload();
}

const alreadyTried = () => { try { return !!sessionStorage.getItem(KEY); } catch { return false; } };
const looksLikeChunkError = (m) => /Loading chunk|ChunkLoadError|dynamically imported module|Importing a module script failed/i.test(String(m || ''));

export function installLoadRescue() {
  if (typeof window === 'undefined' || window.__esRescue) return;
  window.__esRescue = true;
  window.addEventListener('error', (e) => { if (!alreadyTried() && looksLikeChunkError(e && e.message)) clearAndReload(); });
  window.addEventListener('unhandledrejection', (e) => { const r = e && e.reason; if (!alreadyTried() && looksLikeChunkError(r && (r.message || r.name || r))) clearAndReload(); });
  let since = 0;
  let button = null;
  setInterval(() => {
    const stuck = document.querySelector('.loading-screen, [role="status"][aria-label="Loading"]');
    if (!stuck) { since = 0; if (button) { button.remove(); button = null; } return; }
    if (!since) since = Date.now();
    const secs = (Date.now() - since) / 1000;
    if (secs > 16 && !alreadyTried()) { clearAndReload(); return; }
    if (secs > 9 && !button) {
      button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Taking long? Tap to refresh the app';
      button.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:100002;padding:12px 20px;border:0;border-radius:14px;background:#fff;color:#4C1D95;font:800 15px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.4)';
      button.addEventListener('click', clearAndReload);
      document.body.appendChild(button);
    }
  }, 1000);
}
