import React, { StrictMode, Suspense } from 'react';
import ReactDOM, { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Landing from './pages/Landing';
import ContactTab from './components/ContactTab';
import { installChannelClicks } from './utils/channelClicks';
import { installSessionFetch } from './utils/sessionFetch';
import { installLoginPersistence } from './utils/persistLogin';
import { installContentGuard } from './utils/contentGuard';
import { applyDataSaver } from './utils/dataSaver';
import { installMetaPixel } from './utils/metaPixel';
import { lazyRetry, prefetchWhenIdle, RouteFallback, RouteBoundary } from './utils/lazyRetry';
import { installNetworkRecovery } from './utils/networkRecover';
import './styles/admin-bg.css';
import './styles/toasts.css';
import './styles/dialogs.css';
import { installNativeDialogs } from './utils/nativeDialogs';
import { installLoadRescue } from './utils/loadRescue';

installNativeDialogs();
installLoadRescue();
installMetaPixel();
installLoginPersistence();
installSessionFetch();
installContentGuard();
applyDataSaver();
installChannelClicks();
installNetworkRecovery();
// Tap a floating message to dismiss it early.
document.addEventListener('click', (e) => { const t = e.target && e.target.closest && e.target.closest('.sp-ok,.spt-ok,.hire-ok,.sch-ok,.gp-ok,.sg-ok,.mk-okmsg,.hire-err,.sch-err,.auth-error,.mk-err[role="alert"],.spt-err[role="alert"],.sp-err[role="alert"]'); if (t) t.style.display = 'none'; });

// Every page except the landing page is downloaded only when it is opened (and retried on a weak connection), so the
// first screen is small and fast. The app itself is fetched quietly in the background once the landing page is idle.
const appImport = () => import('./App');
const App = lazyRetry(appImport);
const About = lazyRetry(() => import('./pages/About'));
const Contact = lazyRetry(() => import('./pages/Contact'));
const TermsOfService = lazyRetry(() => import('./pages/TermsOfService'));
const PrivacyPolicy = lazyRetry(() => import('./pages/PrivacyPolicy'));
const NotFound = lazyRetry(() => import('./pages/NotFound'));
const SchoolLanding = lazyRetry(() => import('./pages/SchoolLanding'));
const CentreLanding = lazyRetry(() => import('./pages/CentreLanding'));
if (window.location.pathname === '/') prefetchWhenIdle(appImport);

// Loaded on demand so students never download the admin dashboard code.
const Admin = lazyRetry(() => import('./pages/Admin'));
const Partner = lazyRetry(() => import('./pages/Partner'));
const SalesPortal = lazyRetry(() => import('./pages/SalesPortal'));
const HireApply = lazyRetry(() => import('./pages/Hire').then((m) => ({ default: m.HireApply })));
const HireResearch = lazyRetry(() => import('./pages/Hire').then((m) => ({ default: m.HireResearch })));
const GamePage = lazyRetry(() => import('./pages/GamePage'));
const SchoolPortal = lazyRetry(() => import('./pages/SchoolPortal'));
import NextRedirect from './components/NextRedirect';
const ShopPage = lazyRetry(() => import('./pages/ShopPage'));
const Merchants = lazyRetry(() => import('./pages/Merchants'));
const MerchantDash = lazyRetry(() => import('./pages/MerchantDash'));
const MerchantAds = lazyRetry(() => import('./pages/MerchantAds'));
const Market = lazyRetry(() => import('./pages/Market'));
const BookReader = lazyRetry(() => import('./pages/BookReader'));

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <RouteBoundary><Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Marketing site — root domain */}
          <Route path="/" element={<Landing />} />

          {/* The actual product lives under /app from here on. Flutterwave's
              payment redirect and the service worker's notification/reminder
              URLs were updated to match (see api/payment/verify.js,
              api/payment/webhook.js and public/sw.js). */}
          <Route path="/app/about" element={<About />} />
          <Route path="/app/contact" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/app/terms" element={<TermsOfService />} />
          <Route path="/app/privacy" element={<PrivacyPolicy />} />
          <Route path="/app/*" element={<App />} />

          {/* Public book shop (3D previews, free samples) and the in-app reader for bought books */}
          <Route path="/merchants" element={<Merchants />} />
          <Route path="/merchants/dashboard" element={<MerchantDash />} />
          <Route path="/merchants/ads" element={<MerchantAds />} />
          <Route path="/market" element={<Market />} />
          <Route path="/market/:id" element={<Market />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:slug" element={<ShopPage />} />
          <Route path="/read" element={<BookReader />} />
          <Route path="/read/:bookId" element={<BookReader />} />

          {/* Private owner dashboard (password protected on the server) */}
          <Route path="/admin" element={<Admin />} />

          {/* Public games page: guests get 2 free games, then sign up */}
          <Route path="/game" element={<GamePage />} />

          {/* School portal: school admins and teachers */}
          <Route path="/school-portal" element={<SchoolPortal />} />

          {/* Affiliate partner portal */}
          {/* Hiring: public application link and the research page sent by email */}
          <Route path="/hire/r/:token" element={<HireResearch />} />
          <Route path="/hire/:slug" element={<HireApply />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/sales-specialist" element={<SalesPortal />} />

          {/* Old top-level links kept alive so nothing already shared or
              indexed 404s. */}
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />

          <Route path="/school" element={<SchoolLanding />} />
          <Route path="/schools" element={<SchoolLanding />} />
          <Route path="/centre" element={<CentreLanding />} />
          <Route path="/centres" element={<CentreLanding />} />

          {/* Anything else */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense></RouteBoundary>
        <ContactTab />
        <NextRedirect />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
