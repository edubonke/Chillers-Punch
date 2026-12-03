import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { MotionToggleButton } from './MotionControls';

const NAV_LINKS = [
  { to: '/products', label: 'Products' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/for-the-chillers', label: 'For the Chillers' },
  { to: '/sip-n-chill', label: "Sip N' Chill" },
  { to: '/where-to-buy', label: 'Where to Buy' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { policy } = useMotionPreference();
  const disableMotion = !policy.allowRouteTransitions;

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer automatically upon route change (RouteStateSync handles destination focus)
  useLayoutEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close/reset mobile drawer cleanly when viewport transitions into desktop (>= 1024px)
  useEffect(() => {
    if (!mobileOpen || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
        window.requestAnimationFrame(() => {
          const target = document.querySelector<HTMLElement>('header nav a[aria-current="page"]') ?? document.querySelector<HTMLElement>('header a[aria-label="Chillers Punch Home"]');
          target?.focus();
        });
      }
    };
    desktopQuery.addEventListener('change', handleBreakpoint);
    return () => desktopQuery.removeEventListener('change', handleBreakpoint);
  }, [mobileOpen]);

  // Layout cleanup removes inert before destination focus effects run.
  useLayoutEffect(() => {
    if (!mobileOpen) return;

    const appRoot = document.getElementById('root');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();
    if (appRoot) {
      appRoot.setAttribute('inert', '');
      appRoot.setAttribute('aria-hidden', 'true');
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!drawerRef.current.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (appRoot) {
        appRoot.removeAttribute('inert');
        appRoot.removeAttribute('aria-hidden');
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const dismissDrawerToTrigger = () => {
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

  const navigateFromDrawer = (destination: string) => {
    setMobileOpen(false);
    if (pathname === destination) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#f7c61f] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0b0b0d]"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 w-full border-b border-[#0b0b0d]/15 transition-colors duration-200 ${
          scrolled ? 'bg-[#f7f6f2]/95 py-2 backdrop-blur-md' : 'bg-[#f7f6f2] py-2.5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
          {/* Zone 1: Brand Wordmark & Official Logo */}
          <Link
            to="/"
            className="flex min-h-[44px] min-w-0 items-center gap-2 focus-visible:outline-offset-4 sm:gap-2.5"
            aria-label="Chillers Punch Home"
          >
            <img
              src="/assets/official/logo.webp"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className={`w-auto shrink-0 object-contain transition-all duration-200 ${
                scrolled ? 'h-8' : 'h-8 sm:h-10'
              }`}
            />
            <span className="font-display truncate text-lg font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-2xl">
              Chillers Punch
            </span>
          </Link>

          {/* Zone 2: 5 concise single-line editorial navigation links with active underline indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isRouteActive =
                pathname === item.to ||
                (item.to === '/products' && pathname.startsWith('/products/'));
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-1 text-sm font-semibold transition-colors duration-150 ${
                    isRouteActive
                      ? 'text-[#0b0b0d]'
                      : 'text-[#3a3a42] hover:text-[#0b0b0d]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isRouteActive &&
                    (disableMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-1 bottom-1.5 left-1 h-[2.5px] bg-[#e8561a]"
                      />
                    ) : (
                      <motion.span
                        layoutId="desktop-nav-active"
                        aria-hidden="true"
                        transition={{
                          duration: MOTION_DURATIONS.micro,
                          ease: MOTION_EASE.snappy,
                        }}
                        className="absolute right-1 bottom-1.5 left-1 h-[2.5px] bg-[#e8561a]"
                      />
                    ))}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Persistent Accessible Motion Control + Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <MotionToggleButton compact surface="light" />

            <Link
              to="/contact"
              className="hidden min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap bg-[#0b0b0d] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition-colors duration-150 hover:bg-[#e8561a] hover:text-[#0b0b0d] active:scale-[0.97] sm:inline-flex xl:px-5"
            >
              Hit Us Up
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? 'mobile-nav-drawer' : undefined}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#0b0b0d]/25 bg-white text-[#0b0b0d] transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.96] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Modal Mobile Navigation Drawer (rendered via portal outside #root so #root can be cleanly inerted) */}
      {mobileOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <motion.div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            data-focus-surface="dark"
            initial={disableMotion ? false : { x: 24, opacity: 0.96 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: MOTION_DURATIONS.micro, ease: MOTION_EASE.snappy }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#0b0b0d] p-6 text-white lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <Link
                  to="/"
                  onClick={() => navigateFromDrawer('/')}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/assets/official/logo.webp"
                    alt="Chillers Punch logo"
                    width={40}
                    height={40}
                    className="h-10 w-10 bg-white p-1 object-contain"
                  />
                  <span className="font-display text-2xl font-extrabold uppercase">
                    Chillers Punch
                  </span>
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={dismissDrawerToTrigger}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-white/30 bg-transparent text-white transition-colors hover:bg-white hover:text-[#0b0b0d] active:scale-[0.96]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-6 flex flex-col">
                <NavLink
                  to="/"
                  end
                  onClick={() => navigateFromDrawer('/')}
                  className={({ isActive }) =>
                    `font-display border-b border-white/15 py-3.5 text-3xl font-bold uppercase ${
                      isActive ? 'text-[#f7c61f]' : 'text-white'
                    }`
                  }
                >
                  Home
                </NavLink>
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => navigateFromDrawer(item.to)}
                    className={({ isActive }) =>
                      `font-display border-b border-white/15 py-3.5 text-3xl font-bold uppercase ${
                        isActive ? 'text-[#f7c61f]' : 'text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/contact"
                  onClick={() => navigateFromDrawer('/contact')}
                  className="font-display mt-6 inline-flex min-h-[48px] items-center justify-center bg-[#f7c61f] px-6 py-3 text-2xl font-extrabold text-[#0b0b0d] uppercase active:scale-[0.98]"
                >
                  Hit Us Up
                </NavLink>
              </nav>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 text-xs text-neutral-300">
              <MotionToggleButton surface="dark" className="self-start" />
              <p>Drink Responsibly. Not for Persons Under the Age of 18.</p>
            </div>
          </motion.div>,
          document.body
        )}
    </>
  );
};
