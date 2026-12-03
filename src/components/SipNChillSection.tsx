import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, Play, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONTACT } from '../data/chillersData';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { EditorialReveal, KineticHeadline } from './MotionControls';

export const SipNChillSection: React.FC = () => {
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const { policy } = useMotionPreference();
  const allowEntrance = policy.allowEntrance;

  return (
    <section
      aria-labelledby="sip-n-chill-heading"
      data-focus-surface="dark"
      className="border-b border-white/15 bg-[#135796] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Context (5 cols) */}
        <div className="lg:col-span-5">
          <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#b3e8ff] uppercase">
            Sip N&apos; Chill · Podcast and Chill with MacG
          </p>
          <KineticHeadline
            as="h2"
            id="sip-n-chill-heading"
            className="font-display mt-2 text-4xl leading-[0.9] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
          >
            Sip N&apos; Chill Sessions
          </KineticHeadline>

          <p className="mt-4 text-base leading-relaxed text-white/95">
            Enjoy your Chillers Punch responsibly with a fresh episode of{' '}
            <strong className="text-white">Podcast and Chill with MacG</strong>. Watch the verified
            brand highlight or jump directly to the official YouTube broadcast.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              aria-expanded={showTranscript}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-white/45 bg-transparent px-4 py-2.5 text-xs font-bold text-white uppercase transition-colors hover:bg-white hover:text-[#0b0b0d] active:scale-[0.98]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {showTranscript ? 'Hide Episode Summary' : 'Read Episode Summary'}
            </button>

            <a
              href={BRAND_CONTACT.youtubeEpisodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#f7c61f] px-4 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-white active:scale-[0.98]"
            >
              Watch on YouTube
              <ExternalLink
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {showTranscript && (
            <motion.div
              initial={allowEntrance ? { y: -6, opacity: 1 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: allowEntrance ? MOTION_DURATIONS.micro : 0,
                ease: MOTION_EASE.snappy,
              }}
              className="mt-5 border-t border-white/25 bg-[#0d1b4c] p-5 text-xs leading-relaxed text-neutral-200"
            >
              <p className="font-semibold text-[#b3e8ff] uppercase">
                Episode Highlight &amp; Accessibility Notice
              </p>
              <p className="mt-1.5">
                Official Podcast and Chill × Chillers Punch feature highlighting the origin of the
                beverage line, community support across South Africa, and the Sip N&apos; Chill
                viewing experience. Verbatim dialogue transcript and verified closed-caption tracks
                on the external YouTube broadcast have not been independently confirmed in this
                environment.
              </p>
            </motion.div>
          )}

          <div className="mt-5">
            <Link
              to="/sip-n-chill"
              className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#b3e8ff] underline underline-offset-4 hover:text-white"
            >
              Open Sip N&apos; Chill Media Hub →
            </Link>
          </div>
        </div>

        {/* Right Click-to-Load Video Theater (7 cols) */}
        <EditorialReveal delay={0.08} className="lg:col-span-7">
          <div className="overflow-hidden bg-[#0b0b0d]">
            <div className="relative aspect-video w-full overflow-hidden bg-[#0b0b0d]">
              {!playerLoaded ? (
                <div className="group relative flex h-full w-full flex-col items-center justify-center">
                  <img
                    src="/assets/official/sip-n-chill-thumb.jpg"
                    alt="Sip N' Chill Podcast and Chill with MacG episode preview thumbnail"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30"
                  />

                  <div className="relative z-10 flex max-w-md flex-col items-center px-6 text-center">
                    <button
                      type="button"
                      onClick={() => setPlayerLoaded(true)}
                      className="inline-flex min-h-[52px] cursor-pointer items-center gap-3 bg-[#f7c61f] px-6 py-3.5 text-sm font-extrabold text-[#0b0b0d] uppercase transition-transform duration-150 hover:scale-[1.03] hover:bg-white active:scale-[0.97]"
                    >
                      <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      Load &amp; Watch Episode
                    </button>

                    <p data-contrast-surface className="mt-4 flex items-center gap-1.5 bg-[#0b0b0d] px-2 py-1.5 text-xs text-neutral-200">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#b3e8ff]" aria-hidden="true" />
                      Click to load external YouTube player (no autoplay, privacy-first).
                    </p>
                  </div>
                </div>
              ) : (
                <iframe
                  title="Sip N' Chill — Podcast and Chill with MacG & Chillers Punch"
                  src={`https://www.youtube-nocookie.com/embed/${BRAND_CONTACT.youtubeEmbedId}?rel=0&cc_load_policy=1`}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-5 py-2.5 text-xs text-neutral-300">
              <span className="py-1">Podcast and Chill with MacG · Official Featured Video</span>
              {playerLoaded && (
                <button
                  type="button"
                  onClick={() => setPlayerLoaded(false)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center px-2 font-semibold text-[#b3e8ff] underline hover:text-white"
                >
                  Unload Player
                </button>
              )}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
