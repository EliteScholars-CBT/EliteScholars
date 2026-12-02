// After someone signs in from a book page ("sign in to buy" / "sign in to read"), bring them back
// to where they were going. The book pages store the target in sessionStorage('es_next').
import { useEffect } from 'react';
import { getSessionToken } from '../utils/sessionFetch';

export default function NextRedirect() {
  useEffect(() => {
    const id = setInterval(() => {
      try {
        const n = sessionStorage.getItem('es_next');
        if (!n || !getSessionToken()) return;
        if (!window.location.pathname.startsWith('/app')) return; // only act once they are inside the app
        if (!/^\/(shop|read)(\/|\?|$)/.test(n)) { sessionStorage.removeItem('es_next'); return; }
        sessionStorage.removeItem('es_next');
        window.location.assign(n);
      } catch { /* ignore */ }
    }, 1200);
    return () => clearInterval(id);
  }, []);
  return null;
}
