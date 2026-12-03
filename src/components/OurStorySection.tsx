import React from 'react';
import { useInViewport } from '../hooks/useInViewport';
import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { STORY_PILLARS } from '../data/chillersData';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { EditorialReveal, KineticHeadline } from './MotionControls';

export const OurStorySection: React.FC = () => {
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>();
  const { getPolicyForViewport } = useMotionPreference();
  const policy = getPolicyForViewport(inView);
  const allowEntrance = policy.allowEntrance;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const spotlightY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const enableScrollParallax = policy.allowScrollParallax;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-story-heading"
      data-focus-surface="dark"
      className="border-b border-white/15 bg-[#0b0b0d] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto min-w-0 max-w-7xl [overflow-wrap:anywhere]">
        {/* Top Monumental Editorial Statement */}
        <div className="grid min-w-0 grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#f7c61f] uppercase">
              Our Story · South African Entrepreneurship
            </p>
            <KineticHeadline
              as="h2"
              id="our-story-heading"
              className="font-display mt-3 text-4xl leading-[0.9] font-extrabold tracking-tight text-balance text-white uppercase sm:text-6xl lg:text-7xl"
            >
              A Sip of History. A Taste of the Journey.
            </KineticHeadline>
          </div>

          <EditorialReveal delay={0.08} className="min-w-0 lg:col-span-5">
            <blockquote className="text-base leading-relaxed text-neutral-300 italic lg:text-lg">
              “When you have Chillers Punch in your hands: you have a piece of history in your
              hands. You have a piece of the journey in your hands.”
            </blockquote>
          </EditorialReveal>
        </div>

        {/* Asymmetric Editorial Proof + Hairline Chapter Timeline */}
        <div className="mt-12 grid min-w-0 grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Verified SASMA 2024 Milestone Spotlight (5 cols) */}
          <motion.div
            style={enableScrollParallax ? { y: spotlightY } : undefined}
            className="min-w-0 lg:col-span-5"
          >
            <div className="flex flex-col gap-5 sm:flex-row lg:flex-col">
              {/* Masked Editorial Media Reveal */}
              <motion.div
                initial={
                  allowEntrance
                    ? { clipPath: 'inset(0 0 18% 0)', scale: 1.04 }
                    : false
                }
                whileInView={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: allowEntrance ? MOTION_DURATIONS.flavour : 0,
                  ease: MOTION_EASE.editorial,
                }}
                className="h-44 w-44 shrink-0 overflow-hidden border border-white/20 sm:h-40 sm:w-40 lg:h-56 lg:w-56"
              >
                <img
                  src="/assets/official/sasma-2024.webp"
                  alt="2024 SASMA Popular Business on Social Media Winner — Chillers Punch"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div>
                <div className="flex items-center gap-2 text-[#f7c61f]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono-spec text-xs font-semibold uppercase">
                    2024 SASMA Winner
                  </span>
                </div>
                <h3 className="font-display mt-2 text-3xl leading-none font-extrabold uppercase">
                  Popular Business on Social Media
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  Independent South African community backing earned Chillers Punch national
                  recognition at the 2024 South African Social Media Awards—a milestone for the
                  builders and supporters behind the brand.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/our-story"
                className="group inline-flex min-h-[48px] max-w-full items-center gap-2 bg-[#f7c61f] px-6 py-3 text-sm font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-white active:scale-[0.98]"
              >
                Read the Full Story
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right Clean Editorial Chapters (7 cols) with Staggered Reveals */}
          <div className="min-w-0 divide-y divide-white/15 border-t border-white/15 lg:col-span-7">
            {STORY_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.number}
                initial={allowEntrance ? { y: 14, opacity: 1 } : false}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                  delay: allowEntrance ? index * 0.05 : 0,
                  ease: MOTION_EASE.editorial,
                }}
                className="grid min-w-0 grid-cols-1 gap-4 py-8 sm:grid-cols-12"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono-spec text-2xl font-bold text-[#f7c61f]">
                    {pillar.number}.
                  </span>
                </div>
                <div className="min-w-0 sm:col-span-10">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-300">{pillar.copy}</p>
                </div>
              </motion.div>
            ))}
            <div className="py-6 text-xs leading-relaxed text-neutral-400">
              The Chillers community’s unity, creativity, and entrepreneurial milestones exist
              independently of alcohol consumption. Enjoy Chillers Punch responsibly (18+).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
