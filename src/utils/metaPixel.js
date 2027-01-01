// Meta Pixel: measures ad results (page views and completed signups) so Meta ads can be
// optimised for signups. Inactive until REACT_APP_META_PIXEL_ID is set at build time.
// No personal data (name, email) is ever sent to Meta.
const PIXEL_ID = (process.env.REACT_APP_META_PIXEL_ID || '').trim();
const PRIVATE = /^\/(admin|merchant|sales|partner|school)/i;

function ready() {
  return PIXEL_ID && /^\d{8,20}$/.test(PIXEL_ID) && typeof window !== 'undefined' && typeof window.fbq === 'function';
}

export function installMetaPixel() {
  try {
    if (!PIXEL_ID || !/^\d{8,20}$/.test(PIXEL_ID) || typeof window === 'undefined' || window.fbq) return;
    if (PRIVATE.test(window.location.pathname)) return;
    const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    const s = document.createElement('script');
    s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  } catch { /* never break the app for analytics */ }
}

// Call once when a new student account has been created.
export function trackSignup() {
  try { if (ready()) window.fbq('track', 'CompleteRegistration'); } catch { /* ignore */ }
}
