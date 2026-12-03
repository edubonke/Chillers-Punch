import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONTACT } from '../data/chillersData';
import { MotionToggleButton } from './MotionControls';

export const Footer: React.FC = () => {
  return (
    <footer
      data-focus-surface="dark"
      className="border-t border-white/15 bg-[#0b0b0d] text-white"
    >
      {/* High-legibility Responsible Drinking Bar */}
      <div className="border-b border-white/15 bg-[#141418] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/assets/official/aware-org.webp"
              alt="Aware.org.za — Not for persons under the age of 18"
              className="h-10 w-auto bg-white px-2 py-1 object-contain"
              loading="lazy"
            />
            <p className="text-sm font-semibold tracking-wide text-white">
              DRINK RESPONSIBLY. NOT FOR PERSONS UNDER THE AGE OF 18.
            </p>
          </div>
          <Link
            to="/responsible-drinking"
            className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#f7c61f] underline underline-offset-4 hover:text-white"
          >
            Responsible Drinking &amp; Compliance
          </Link>
        </div>
      </div>

      {/* Main Editorial Footer Hierarchy */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src="/assets/official/logo.webp"
                alt="Chillers Punch official logo"
                className="h-14 w-14 bg-white p-1.5 object-contain"
                loading="lazy"
              />
              <div>
                <span className="font-display block text-4xl leading-none font-extrabold tracking-tight uppercase">
                  Chillers Punch
                </span>
                <span className="font-mono-spec mt-1 block text-xs text-neutral-400 uppercase">
                  South African Spirit Coolers · Est. 2023
                </span>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-300">
              South African ready-to-drink spirit coolers and zero-alcohol refreshments crafted for
              adults aged 18+. Born from the Chillers community and shared across Southern Africa.
            </p>
            <p className="mt-4 text-sm text-neutral-300">
              Official Inquiries:{' '}
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="font-semibold text-[#f7c61f] underline underline-offset-4 hover:text-white"
              >
                {BRAND_CONTACT.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-spec text-xs font-bold tracking-widest text-neutral-400 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-neutral-200">
              <li>
                <Link to="/products" className="hover:text-[#f7c61f]">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#f7c61f]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/for-the-chillers" className="hover:text-[#f7c61f]">
                  For the Chillers
                </Link>
              </li>
              <li>
                <Link to="/sip-n-chill" className="hover:text-[#f7c61f]">
                  Sip N&apos; Chill
                </Link>
              </li>
              <li>
                <Link to="/where-to-buy" className="hover:text-[#f7c61f]">
                  Where to Buy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#f7c61f]">
                  Hit Us Up
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono-spec text-xs font-bold tracking-widest text-neutral-400 uppercase">
              Official Channels &amp; Legal
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-neutral-200">
              <li>
                <a
                  href={BRAND_CONTACT.xTwitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#f7c61f]"
                >
                  X (Twitter) · @ChillersPunch
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#f7c61f]"
                >
                  TikTok · @chillers.punch
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#f7c61f]"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="border-t border-white/10 pt-3">
                <Link to="/privacy-policy" className="hover:text-[#f7c61f]">
                  Privacy Policy (POPIA)
                </Link>
              </li>
              <li>
                <Link to="/responsible-drinking" className="hover:text-[#f7c61f]">
                  Responsible Drinking &amp; 18+ Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Accessible Motion Control */}
      <div className="border-t border-white/15 px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 text-xs text-neutral-400 md:flex-row md:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <p>Independent Chillers Punch website concept · Not an authorised brand website.</p>
            <p>
              No online alcohol sales on this site. Alcoholic products strictly for 18+ in South
              Africa.
            </p>
          </div>
          <MotionToggleButton surface="dark" />
        </div>
      </div>
    </footer>
  );
};
