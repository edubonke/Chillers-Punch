import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAgeGate } from '../context/AgeGateContext';
import { BRAND_CONTACT } from '../data/chillersData';
import { isPublicComplianceRoute } from '../utils/chillersLogic';

export const AgeAffirmationGate: React.FC = () => {
  const { status, confirmAge18Plus, rejectUnder18, resetAgeVerification } = useAgeGate();
  const { pathname } = useLocation();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const isComplianceRoute = isPublicComplianceRoute(pathname);

  useEffect(() => {
    if (status === 'eligible' || isComplianceRoute || !dialogRef.current) return;

    const timer = window.requestAnimationFrame(() => {
      if (!dialogRef.current) return;
      if (status === 'under18') {
        const heading = dialogRef.current.querySelector<HTMLElement>('#age-gate-heading');
        heading?.focus();
      } else {
        const firstButton = dialogRef.current.querySelector<HTMLElement>('button, a[href]');
        firstButton?.focus();
      }
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!focusable.includes(document.activeElement as HTMLElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [status, isComplianceRoute]);

  if (status === 'eligible' || isComplianceRoute) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
      aria-describedby="age-gate-description"
      data-focus-surface="dark"
      className="fixed inset-0 z-50 flex min-h-screen flex-col justify-between overflow-y-auto bg-[#0b0b0d] px-4 py-8 text-white sm:px-8"
    >
      {/* Subtle geometric halftone backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-10 halftone-dots-lg text-white"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-2xl items-center justify-between border-b border-white/15 pb-5">
        <div className="flex items-center gap-3">
          <img
            src="/assets/official/logo.webp"
            alt="Chillers Punch official speech-bubble logo"
            className="h-12 w-12 bg-white p-1 object-contain"
          />
          <span className="font-display text-2xl font-bold tracking-wide uppercase">
            Chillers Punch
          </span>
        </div>
        <span className="font-mono-spec text-xs tracking-wider text-neutral-300 uppercase">
          South Africa · 18+
        </span>
      </header>

      <main className="relative z-10 mx-auto my-auto w-full max-w-2xl py-10">
        {status === 'unverified' ? (
          <div className="border border-white/25 bg-[#131317] p-5 sm:p-10">
            <p className="font-mono-spec mb-3 text-xs tracking-widest text-[#f7c61f] uppercase">
              Responsible Age Affirmation
            </p>
            <h1
              id="age-gate-heading"
              tabIndex={-1}
              className="font-display text-4xl leading-none font-extrabold tracking-tight text-white uppercase sm:text-5xl"
            >
              Are you at least 18 years old?
            </h1>
            <p
              id="age-gate-description"
              className="mt-4 max-w-xl text-base leading-relaxed text-neutral-200"
            >
              Chillers Punch produces alcoholic ready-to-drink spirit coolers (5% Alc/Vol) as well
              as a zero-alcohol option. In accordance with South African law and responsible
              marketing standards, you must be 18 years or older to enter.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={confirmAge18Plus}
                className="min-h-[52px] cursor-pointer bg-[#f7c61f] px-6 py-3.5 text-base font-bold text-[#0b0b0d] transition-colors duration-150 hover:bg-white"
              >
                Yes, I am 18 or older
              </button>
              <button
                type="button"
                onClick={rejectUnder18}
                className="min-h-[52px] cursor-pointer border border-white/40 bg-transparent px-6 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
              >
                No, I am under 18
              </button>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-neutral-400">
              Independent Kubhexa Digital redesign concept, not an authorised Chillers Punch website. No personal information or date of birth is collected. Selecting “Yes” stores an
              anonymous browser session eligibility flag until your browser session ends.
            </p>
          </div>
        ) : (
          <div
            className="border border-[#f7798e]/45 bg-[#131317] p-5 sm:p-10"
            role="alert"
          >
            <div className="mb-4 flex items-center gap-3 text-[#f7798e]">
              <ShieldAlert className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="font-mono-spec text-xs tracking-widest uppercase">
                Access Restricted
              </span>
            </div>
            <h1
              id="age-gate-heading"
              tabIndex={-1}
              className="font-display text-4xl leading-none font-extrabold text-white uppercase sm:text-5xl"
            >
              Not for persons under 18
            </h1>
            <p
              id="age-gate-description"
              className="mt-4 max-w-xl text-base leading-relaxed text-neutral-200"
            >
              Chillers Punch alcoholic products and promotional brand experiences are strictly for
              adults aged 18 and over. Please visit Aware.org South Africa or read our non-promotional
              responsible drinking notice for alcohol education resources.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_CONTACT.awareOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center border-2 border-white bg-white px-5 py-3 text-sm font-bold text-[#0b0b0d] transition-colors hover:bg-neutral-200"
              >
                Visit Aware.org.za
              </a>
              <button
                type="button"
                onClick={resetAgeVerification}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-white/40 px-4 py-3 text-sm font-medium text-neutral-200 transition-colors hover:border-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Return to verification
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-neutral-300">
        <div className="flex items-center gap-3">
          <img
            src="/assets/official/aware-org.webp"
            alt="Aware.org.za — Not for persons under the age of 18"
            className="h-9 w-auto bg-white px-2 py-1 object-contain"
          />
          <span>Drink Responsibly. Not for Persons Under the Age of 18.</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/responsible-drinking"
            className="underline decoration-white/40 underline-offset-4 hover:text-white"
          >
            Responsible Drinking
          </Link>
          <Link
            to="/privacy-policy"
            className="underline decoration-white/40 underline-offset-4 hover:text-white"
          >
            Privacy Policy
          </Link>
          <a
            href={BRAND_CONTACT.arbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/40 underline-offset-4 hover:text-white"
          >
            ARB SA Code Standards
          </a>
        </div>
      </footer>
    </div>
  );
};
