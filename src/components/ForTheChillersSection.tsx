import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONTACT, CAMPAIGNS } from '../data/chillersData';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { EditorialReveal, KineticHeadline } from './MotionControls';

export const ForTheChillersSection: React.FC = () => {
  const featured = CAMPAIGNS[0];
  const secondary = CAMPAIGNS.slice(1);
  const { policy } = useMotionPreference();
  const allowEntrance = policy.allowEntrance;

  return (
    <section
      aria-labelledby="for-the-chillers-heading"
      className="border-b border-[#0b0b0d]/15 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0b0b0d]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-spec text-xs font-semibold tracking-wider text-[#4b4b53] uppercase">
              For The Chillers · Culture &amp; Community Milestones
            </p>
            <KineticHeadline
              as="h2"
              id="for-the-chillers-heading"
              className="font-display mt-1 text-4xl font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-5xl"
            >
              Moments Shaped Together
            </KineticHeadline>
          </div>

          <Link
            to="/for-the-chillers"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0b0b0d] underline decoration-[#e8561a] decoration-2 underline-offset-4 hover:text-[#e8561a]"
          >
            Explore For the Chillers
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetric Street-Editorial Feature & Chronology */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Lead Feature with Official Artwork (5 cols) */}
          <EditorialReveal className="lg:col-span-5">
            <article>
              {featured.image && (
                <motion.div
                  initial={
                    allowEntrance ? { clipPath: 'inset(0 0 14% 0)', scale: 1.03 } : false
                  }
                  whileInView={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: allowEntrance ? MOTION_DURATIONS.flavour : 0,
                    ease: MOTION_EASE.editorial,
                  }}
                  className="overflow-hidden bg-[#f7f6f2]"
                >
                  <img
                    src={featured.image}
                    alt={featured.imageAlt || featured.title}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </motion.div>
              )}

              <div className="mt-5 font-mono-spec flex items-center gap-2 text-xs font-bold text-[#c8420e] uppercase">
                <span>{featured.year}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.category}</span>
              </div>

              <h3 className="font-display mt-2 text-3xl leading-tight font-extrabold text-[#0b0b0d] uppercase">
                {featured.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#2b2b33] sm:text-base">
                {featured.summary}
              </p>
            </article>
          </EditorialReveal>

          {/* Structured Editorial Campaign Index (7 cols) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="divide-y divide-[#0b0b0d]/15 border-t border-[#0b0b0d]/15">
              {secondary.map((campaign, idx) => (
                <motion.article
                  key={campaign.id}
                  initial={allowEntrance ? { y: 12, opacity: 1 } : false}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                    delay: allowEntrance ? idx * 0.05 : 0,
                    ease: MOTION_EASE.editorial,
                  }}
                  className="grid gap-3 py-7 sm:grid-cols-12"
                >
                  <div className="font-mono-spec text-xs font-bold text-[#4b4b53] uppercase sm:col-span-3">
                    <span>0{idx + 2}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{campaign.year}</span>
                    <span className="mt-1 block text-[#c8420e]">{campaign.category}</span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-display text-2xl font-extrabold text-[#0b0b0d] uppercase sm:text-3xl">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3a3a42]">
                      {campaign.summary}
                    </p>
                    <p className="font-mono-spec mt-3 text-xs font-semibold text-[#0b0b0d] uppercase">
                      {campaign.highlight}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Clean Editorial Social Channel Strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#0b0b0d]/20 bg-[#f7f6f2] p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#0b0b0d] uppercase">
                  Official Brand Channels
                </h3>
                <p className="mt-1 text-xs font-medium text-[#4b4b53] sm:text-sm">
                  Follow Chillers Punch announcements and cultural moments (18+).
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={BRAND_CONTACT.xTwitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 border border-[#0b0b0d]/25 bg-white px-4 py-2 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.98]"
                >
                  X @ChillersPunch
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BRAND_CONTACT.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 border border-[#0b0b0d]/25 bg-white px-4 py-2 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.98]"
                >
                  TikTok
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BRAND_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram destination linked by the existing brand website"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 border border-[#0b0b0d]/25 bg-white px-4 py-2 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.98]"
                >
                  Instagram
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
