import React, { useState } from 'react';
import { Search, Store } from 'lucide-react';
import { motion } from 'motion/react';
import { VERIFIED_REGIONS, VERIFIED_STOCKISTS } from '../data/chillersData';
import { filterStockists } from '../utils/chillersLogic';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { KineticHeadline } from './MotionControls';

const CHANNELS = ['All Channels', 'National Retailer', 'Specialist Liquor', 'Wholesale & Bulk'];

export const StockistsSection: React.FC = () => {
  const [region, setRegion] = useState<string>('All Regions');
  const [channel, setChannel] = useState<string>('All Channels');
  const [query, setQuery] = useState<string>('');
  const { policy } = useMotionPreference();
  const allowEntrance = policy.allowEntrance;

  const filtered = filterStockists(VERIFIED_STOCKISTS, { region, channel, query });
  const hasActiveFilters =
    region !== 'All Regions' || channel !== 'All Channels' || query.trim() !== '';

  const resetAllFilters = () => {
    setRegion('All Regions');
    setChannel('All Channels');
    setQuery('');
  };

  return (
    <section
      aria-labelledby="stockists-heading"
      className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0b0b0d]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-spec text-xs font-semibold tracking-wider text-[#4b4b53] uppercase">
              Southern African Distribution · Retail Partners
            </p>
            <KineticHeadline
              as="h2"
              id="stockists-heading"
              className="font-display mt-1 text-4xl font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-5xl"
            >
              Where To Buy
            </KineticHeadline>
          </div>

          <a
            href="https://chillerspunch.com/where-to-buy/"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0b0b0d] underline decoration-[#e8561a] decoration-2 underline-offset-4 hover:text-[#e8561a]"
          >
            Official Stockist Directory →
          </a>
        </div>

        {/* Scope Notice */}
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[#3a3a42] sm:text-sm">
          The brand lists distribution across South Africa, Botswana, Namibia, Eswatini and Lesotho. Only individually supported listings appear below; check the official directory for more retailers and confirm availability with the branch.
        </p>

        {/* Filter & Search Controls */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-wrap gap-1.5 lg:col-span-7" role="group" aria-label="Filter by country">
            {VERIFIED_REGIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRegion(item)}
                aria-pressed={region === item}
                className={`min-h-[44px] cursor-pointer px-3.5 py-2 text-xs font-bold uppercase transition-colors active:scale-[0.97] ${
                  region === item
                    ? 'bg-[#0b0b0d] text-white'
                    : 'border border-[#0b0b0d]/20 bg-white text-[#0b0b0d] hover:border-[#0b0b0d]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5">
            <div className="relative flex-1">
              <label htmlFor="stockist-search" className="sr-only">
                Search supported stockist listings
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4b4b53]"
                aria-hidden="true"
              />
              <input
                id="stockist-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by retailer name..."
                className="min-h-[44px] w-full border border-[#0b0b0d]/25 bg-white pr-3 pl-9 text-sm text-[#0b0b0d] placeholder:text-[#6b6b76]"
              />
            </div>

            <div>
              <label htmlFor="stockist-channel" className="sr-only">
                Filter by retail channel
              </label>
              <select
                id="stockist-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="min-h-[44px] w-full cursor-pointer border border-[#0b0b0d]/25 bg-white px-3 text-xs font-bold text-[#0b0b0d] uppercase sm:w-auto"
              >
                {CHANNELS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Filter Result Count & Reset Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#0b0b0d]/15 py-3">
          <p
            aria-live="polite"
            className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase"
          >
            Showing {filtered.length} of {VERIFIED_STOCKISTS.length} supported listings
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-[44px] cursor-pointer items-center border border-[#0b0b0d]/30 bg-white px-3 py-1 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#0b0b0d] hover:text-white"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Directory States: Empty / Hairline Editorial Index */}
        <div className="mt-6">
          {filtered.length === 0 ? (
            <div
              role="status"
              className="border border-[#0b0b0d]/20 bg-white p-8 text-center"
            >
              <Store className="mx-auto h-8 w-8 text-[#4b4b53]" aria-hidden="true" />
              <h3 className="font-display mt-3 text-2xl font-bold text-[#0b0b0d] uppercase">
                No Matching Retailers Found
              </h3>
              <p className="mt-2 text-sm text-[#4b4b53]">
                No individually supported listings matched “{query || `${region} / ${channel}`}”.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center bg-[#f7c61f] px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.98]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((partner, index) => (
                <motion.article
                  key={partner.id}
                  initial={allowEntrance ? { y: 8, opacity: 1 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: allowEntrance ? MOTION_DURATIONS.micro : 0,
                    delay: allowEntrance ? Math.min(index * 0.02, 0.16) : 0,
                    ease: MOTION_EASE.snappy,
                  }}
                  className="flex flex-col justify-between border border-[#0b0b0d]/15 bg-white p-5 transition-colors hover:border-[#0b0b0d]/45"
                >
                  <div>
                    <div className="font-mono-spec flex items-center justify-between gap-2 text-xs font-semibold text-[#4b4b53] uppercase">
                      <span>{partner.channel}</span>
                      <span>Brand listing</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-extrabold text-[#0b0b0d] uppercase">
                      {partner.name}
                    </h3>
                  </div>

                  <div className="mt-4 border-t border-[#0b0b0d]/10 pt-3 text-xs text-[#3a3a42]">
                    <span className="font-semibold text-[#0b0b0d]">Regions: </span>
                    {partner.countries.join(', ')}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
