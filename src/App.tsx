import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { AgeGateProvider, useAgeGate } from './context/AgeGateContext';
import { FlavourThemeProvider } from './context/FlavourThemeContext';
import { MotionPreferenceProvider } from './context/MotionPreferenceContext';
import { AgeAffirmationGate } from './components/AgeAffirmationGate';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MotionPageShell } from './components/MotionControls';
import { HomePage } from './pages/HomePage';
import { getRouteMetadata, isPublicComplianceRoute } from './utils/chillersLogic';

const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const OurStoryPage = lazy(() =>
  import('./pages/StoryAndCommunityPages').then((m) => ({ default: m.OurStoryPage }))
);
const ForTheChillersPage = lazy(() =>
  import('./pages/StoryAndCommunityPages').then((m) => ({ default: m.ForTheChillersPage }))
);
const SipNChillPage = lazy(() =>
  import('./pages/StoryAndCommunityPages').then((m) => ({ default: m.SipNChillPage }))
);
const StockistsPage = lazy(() =>
  import('./pages/StoryAndCommunityPages').then((m) => ({ default: m.StockistsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.ContactPage }))
);
const ResponsibleDrinkingPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.ResponsibleDrinkingPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

type NavigationMemory = { key: string | null; positions: Map<string, number> };

function updateMetadata(pathname: string) {
  const metadata = getRouteMetadata(pathname);
  document.title = metadata.title;
  const setMeta = (attribute: 'name' | 'property', name: string, content: string) => {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attribute, name);
      document.head.appendChild(tag);
    }
    tag.content = content;
  };
  setMeta('name', 'description', metadata.description);
  setMeta('property', 'og:title', metadata.title);
  setMeta('property', 'og:description', metadata.description);
  setMeta('property', 'og:image', new URL(metadata.image, window.location.origin).href);
  setMeta('name', 'twitter:title', metadata.title);
  setMeta('name', 'twitter:description', metadata.description);
  setMeta('name', 'twitter:image', new URL(metadata.image, window.location.origin).href);
}

// Runs inside Suspense after the actual destination has committed, not while its fallback is displayed.
const RouteDestinationSync: React.FC<{
  memory: NavigationMemory;
  onAnnounce: (message: string) => void;
}> = ({ memory, onAnnounce }) => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    updateMetadata(pathname);
    const changed = memory.key !== key;
    memory.key = key;
    if (changed) {
      let target: HTMLElement | null = null;
      if (hash) {
        try { target = document.getElementById(decodeURIComponent(hash.slice(1))); }
        catch { target = null; }
      }
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      } else {
        const y = navigationType === 'POP' ? memory.positions.get(key) ?? 0 : 0;
        window.scrollTo({ top: y, behavior: 'instant' });
        target = document.querySelector<HTMLElement>('main h1') ?? document.getElementById('main-content');
      }
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        // The mobile drawer's layout cleanup may run after a destination commit.
        // Retry once after the root has been made interactive again.
        target.focus({ preventScroll: true });
        if (document.activeElement !== target) {
          const destination = target;
          window.requestAnimationFrame(() => {
            if (memory.key === key && destination.isConnected && !destination.closest('[inert]')) {
              destination.focus({ preventScroll: true });
            }
          });
        }
      }
      onAnnounce(`Navigated to ${getRouteMetadata(pathname).title}`);
    }
    const record = () => {
      memory.positions.set(key, window.scrollY);
      if (memory.positions.size > 100) {
        const oldest = memory.positions.keys().next().value;
        if (oldest !== undefined) memory.positions.delete(oldest);
      }
    };
    record();
    window.addEventListener('scroll', record, { passive: true });
    return () => window.removeEventListener('scroll', record);
  }, [pathname, hash, key, navigationType, memory, onAnnounce]);
  return null;
};

/** Recoverable failure screen for render errors or a failed lazy-loaded chunk. */
class RouteErrorBoundary extends React.Component<{children: React.ReactNode; pathname: string}, {failed: boolean; pathname: string}> {
  state = {failed: false, pathname: this.props.pathname};
  static getDerivedStateFromProps(props: {pathname: string}, state: {pathname: string; failed: boolean}) {
    return props.pathname !== state.pathname ? {failed: false, pathname: props.pathname} : null;
  }
  static getDerivedStateFromError() { return {failed: true}; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section role="alert" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-extrabold uppercase">This page could not load.</h1>
        <p className="mt-4">Please reload the page or return to the homepage.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <button type="button" onClick={() => window.location.reload()} className="min-h-[44px] bg-[#0b0b0d] px-5 py-3 font-bold text-white">Reload page</button>
          <Link to="/" className="inline-flex min-h-[44px] items-center border px-5 py-3 font-bold">Return to homepage</Link>
        </div>
      </section>
    );
  }
}

const RouteFallback: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-busy="true">
    <div className="border border-[#0b0b0d]/20 bg-white p-8 font-display text-2xl font-bold uppercase">
      Loading page...
    </div>
  </div>
);

const AppShell: React.FC = () => {
  const { isEligible, resetAgeVerification } = useAgeGate();
  const { pathname } = useLocation();
  const [routeAnnouncement, setRouteAnnouncement] = useState('');
  const navigationMemory = useRef<NavigationMemory>({ key: null, positions: new Map() });
  const showPublicComplianceOnly = !isEligible && isPublicComplianceRoute(pathname);

  useEffect(() => {
    const old = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = old; };
  }, []);

  useEffect(() => {
    if (!isEligible && !showPublicComplianceOnly) {
      navigationMemory.current.key = null;
      // Clear stale product-specific social metadata when returning to the gate.
      updateMetadata('/');
      document.title = 'Age Affirmation — Chillers Punch';
    }
  }, [isEligible, showPublicComplianceOnly, pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f6f2] text-[#0b0b0d]">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {routeAnnouncement}
      </div>

      <AgeAffirmationGate />

      {isEligible && (
        <>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1">
            <RouteErrorBoundary pathname={pathname}>
            <Suspense fallback={<RouteFallback />}>
              <RouteDestinationSync memory={navigationMemory.current} onAnnounce={setRouteAnnouncement} />
              <MotionPageShell pathname={pathname}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/:slug" element={<ProductDetailPage />} />
                  <Route path="/our-story" element={<OurStoryPage />} />
                  <Route path="/for-the-chillers" element={<ForTheChillersPage />} />
                  <Route path="/sip-n-chill" element={<SipNChillPage />} />
                  <Route path="/where-to-buy" element={<StockistsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/responsible-drinking" element={<ResponsibleDrinkingPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MotionPageShell>
            </Suspense>
            </RouteErrorBoundary>
          </main>
          <Footer />
        </>
      )}

      {showPublicComplianceOnly && (
        <>
          <header
            data-focus-surface="dark"
            className="border-b-2 border-[#0b0b0d] bg-[#0b0b0d] px-4 py-4 text-white sm:px-6 lg:px-8"
          >
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/official/logo.webp"
                  alt="Chillers Punch logo"
                  className="h-9 w-9 bg-white p-1 object-contain"
                />
                <span className="font-display text-xl font-extrabold tracking-wide uppercase">
                  Chillers Punch · Legal &amp; Compliance
                </span>
              </div>
              <Link
                to="/"
                onClick={resetAgeVerification}
                className="inline-flex min-h-[44px] items-center border-2 border-white bg-[#f7c61f] px-4 py-2 text-xs font-bold text-[#0b0b0d] uppercase"
              >
                Return to 18+ Verification
              </Link>
            </div>
          </header>

          <main id="main-content" tabIndex={-1} className="flex-1">
            <RouteErrorBoundary pathname={pathname}>
            <Suspense fallback={<RouteFallback />}>
              <RouteDestinationSync memory={navigationMemory.current} onAnnounce={setRouteAnnouncement} />
              <Routes>
                <Route path="/responsible-drinking" element={<ResponsibleDrinkingPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              </Routes>
            </Suspense>
            </RouteErrorBoundary>
          </main>

          <footer
            data-focus-surface="dark"
            className="border-t-2 border-[#0b0b0d] bg-[#0b0b0d] px-4 py-5 text-xs text-neutral-300 sm:px-6 lg:px-8"
          >
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
              <span>Drink Responsibly. Not for Persons Under the Age of 18.</span>
              <div className="flex items-center gap-4">
                <Link to="/responsible-drinking" className="underline hover:text-white">
                  Responsible Drinking
                </Link>
                <Link to="/privacy-policy" className="underline hover:text-white">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AgeGateProvider>
        <MotionPreferenceProvider>
          <FlavourThemeProvider>
            <AppShell />
          </FlavourThemeProvider>
        </MotionPreferenceProvider>
      </AgeGateProvider>
    </BrowserRouter>
  );
}
