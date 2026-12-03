import { productImageProps } from '../utils/productImages';
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { PRODUCTS } from '../data/chillersData';
import { useFlavourTheme } from '../context/FlavourThemeContext';
import { useInViewport } from '../hooks/useInViewport';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { getAccessibleForeground } from '../utils/chillersLogic';
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_SPRINGS,
  clampHeroPointerOffset,
} from '../motion/motionTokens';
import { FlavourEnvironmentBackdrop } from './FlavourEnvironmentBackdrop';

export const SignatureHero: React.FC = () => {
  const { activeFlavour, activeIndex, selectFlavour } = useFlavourTheme();
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>();
  const { getPolicyForViewport } = useMotionPreference();
  const policy = getPolicyForViewport(inView);
  const allowEntrance = policy.allowEntrance;
  const allowScrollDepth = policy.allowScrollParallax;

  // MotionValue-based pointer parallax (zero React state re-renders on pointermove)
  const pointerRawX = useMotionValue(0);
  const pointerRawY = useMotionValue(0);
  const pointerRawRotate = useMotionValue(0);

  const springX = useSpring(pointerRawX, MOTION_SPRINGS.pointerTilt);
  const springY = useSpring(pointerRawY, MOTION_SPRINGS.pointerTilt);
  const springRotate = useSpring(pointerRawRotate, MOTION_SPRINGS.pointerTilt);

  // Smoothly return can tilt to neutral center when pointer motion is disabled/paused
  useEffect(() => {
    if (!policy.allowPointerTilt) {
      pointerRawX.set(0);
      pointerRawY.set(0);
      pointerRawRotate.set(0);
    }
  }, [policy.allowPointerTilt, pointerRawX, pointerRawY, pointerRawRotate]);

  // Scroll-linked spatial depth (Hero -> Flavour Explorer continuity)
  const scrollAnchorRef = useRef<HTMLElement | null>(null);
  const setRefs = (node: HTMLElement | null) => {
    sectionRef.current = node;
    scrollAnchorRef.current = node;
  };

  const { scrollYProgress } = useScroll({
    target: scrollAnchorRef,
    offset: ['start start', 'end start'],
  });
  const scrollCanY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const scrollTypeY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!policy.allowPointerTilt || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    const next = clampHeroPointerOffset(normX, normY);
    pointerRawX.set(next.x);
    pointerRawY.set(next.y);
    pointerRawRotate.set(next.rotate);
  };

  const handlePointerLeave = () => {
    pointerRawX.set(0);
    pointerRawY.set(0);
    pointerRawRotate.set(0);
  };

  const heroInk = getAccessibleForeground(activeFlavour.theme.bg);
  const usesDarkInk = heroInk === '#0B0B0D';

  const primaryCtaClasses = usesDarkInk
    ? 'bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
    : 'bg-[#f7c61f] text-[#0b0b0d] hover:bg-white';

  const secondaryCtaClasses = usesDarkInk
    ? 'border border-[#0b0b0d]/35 bg-white text-[#0b0b0d] hover:bg-[#f7f6f2]'
    : 'border border-white/45 bg-[#0b0b0d] text-white hover:bg-[#1e1e24]';

  return (
    <section
      ref={setRefs}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="hero-heading"
      data-focus-surface={usesDarkInk ? 'light' : 'dark'}
      data-flavour-scene={activeFlavour.id}
      data-pointer-motion={policy.allowPointerTilt ? 'enabled' : 'disabled'}
      className={`signature-hero relative isolate overflow-hidden flavour-transition ${inView ? '' : 'is-offscreen'}`}
      style={{
        backgroundColor: activeFlavour.theme.bg,
        color: heroInk,
      }}
    >
      {/* Decorative Ambient Layer: scale/drift only behind readable stage */}
      <motion.div
        initial={allowEntrance ? { scale: 1.03 } : false}
        animate={{ scale: 1 }}
        transition={{
          duration: allowEntrance ? MOTION_DURATIONS.flavour : 0,
          ease: MOTION_EASE.editorial,
        }}
        className="signature-hero-art pointer-events-none absolute inset-0"
      >
        <FlavourEnvironmentBackdrop flavourId={activeFlavour.id} variant="hero" />
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        {/* Top Editorial Ledger Strip */}
        <div data-contrast-surface style={{ backgroundColor: activeFlavour.theme.bg }} className="relative z-30 flex items-center justify-between gap-3 border-b border-current/20 py-2 text-xs font-semibold">
          <span className="font-mono-spec whitespace-nowrap tracking-wider uppercase">
            South Africa <span className="hidden sm:inline">· Est. 2023 </span>· 18+
          </span>
          <span className="font-mono-spec whitespace-nowrap uppercase">
            0{activeIndex + 1} / 0{PRODUCTS.length}
            <span className="hidden sm:inline"> · {activeFlavour.shortName}</span>
          </span>
        </div>

        {/* Unified Spatial Composition */}
        <div className="signature-hero-stage relative grid min-w-0 items-center gap-y-3 py-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-8 lg:gap-y-0 lg:py-5">
          {/* Desktop Freestanding Product Axis with MotionValue Pointer Tilt + Smooth Scroll Depth */}
          <motion.div
            data-motion-layer="can"
            style={allowScrollDepth ? { y: scrollCanY } : undefined}
            className="signature-hero-product pointer-events-none hidden min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:flex lg:items-center lg:justify-center"
          >
            <motion.div
              initial={allowEntrance ? { y: 14, rotate: -7, scale: 0.97 } : false}
              animate={{ y: 0, rotate: -4, scale: 1 }}
              transition={{
                duration: allowEntrance ? MOTION_DURATIONS.flavour : 0,
                ease: MOTION_EASE.snappy,
              }}
              className="relative flex max-w-full items-center justify-center px-8 pt-12 pb-4"
            >
              {/* Signature HE NDAAA! decorative badge (fixed aspect to prevent layout shift) */}
              <motion.div
                data-motion-layer="motif"
                initial={allowEntrance ? { y: -8, scale: 0.94 } : false}
                animate={{ y: 0, scale: 1 }}
                transition={{
                  duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                  delay: allowEntrance ? 0.12 : 0,
                  ease: MOTION_EASE.snappy,
                }}
                className="signature-hero-badge absolute top-2 left-0 z-30 -rotate-6 bg-[#0b0b0d] px-3.5 py-2 shadow-[0_12px_26px_rgba(11,11,13,0.32)]"
              >
                <img
                  src="/assets/official/he-ndaaa.webp"
                  alt="HE NDAAA! — signature Chillers Punch expression"
                  width={168}
                  height={32}
                  className="h-8 w-[168px] object-contain"
                />
              </motion.div>

              <motion.div
                style={{
                  x: springX,
                  y: springY,
                  rotate: springRotate,
                  willChange: policy.allowPointerTilt ? 'transform' : 'auto',
                }}
              >
                <img
                  {...productImageProps(activeFlavour, "(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 640px) 170px, 135px")}
                  alt={activeFlavour.imageAlt}
                  fetchPriority="high"
                  className="signature-hero-can w-auto max-w-full object-contain drop-shadow-[0_30px_38px_rgba(11,11,13,0.46)]"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Monumental Typographic Layer — 100% immediately legible at initial render (no concealed mask) */}
          <motion.div
            data-motion-layer="typography"
            style={allowScrollDepth ? { y: scrollTypeY } : undefined}
            className="signature-hero-heading relative z-30 min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end"
          >
            <h1
              id="hero-heading"
              tabIndex={-1}
              data-contrast-surface
              style={{ backgroundColor: activeFlavour.theme.bg }}
              className="font-display w-fit max-w-full text-[clamp(2.5rem,11vw,4.15rem)] leading-[0.9] font-extrabold tracking-tight uppercase lg:text-[clamp(3.75rem,6.1vw,6.75rem)]"
            >
              <span className="block">Made For</span>
              <span className="block italic">The Chillers.</span>
            </h1>
          </motion.div>

          {/* Dedicated Mobile Mid-Stage: Can + HE NDAAA! Stamp + Active Flavour Info (Immediately Visible) */}
          <div className="mt-4 grid grid-cols-12 items-center gap-3 lg:hidden">
            <motion.div
              data-motion-layer="can"
              initial={allowEntrance ? { y: 8, scale: 0.97 } : false}
              animate={{ y: 0, scale: 1 }}
              transition={{
                duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                ease: MOTION_EASE.snappy,
              }}
              className="col-span-6 flex items-center justify-center"
            >
              <img
                {...productImageProps(activeFlavour, "(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 640px) 170px, 135px")}
                alt={activeFlavour.imageAlt}
                fetchPriority="high"
                className="h-[205px] w-auto -rotate-3 object-contain drop-shadow-[0_18px_22px_rgba(11,11,13,0.42)] sm:h-[260px]"
              />
            </motion.div>

            <div data-contrast-surface style={{ backgroundColor: activeFlavour.theme.bg }} className="col-span-6 flex min-w-0 flex-col items-start gap-2 px-1 py-2 [overflow-wrap:anywhere]">
              <div className="inline-block bg-[#0b0b0d] px-2.5 py-1">
                <img
                  src="/assets/official/he-ndaaa.webp"
                  alt=""
                  aria-hidden="true"
                  width={105}
                  height={20}
                  className="h-5 w-[105px] object-contain"
                />
              </div>
              <p className="font-display text-2xl leading-none font-extrabold uppercase">
                {activeFlavour.name}
              </p>
              <p className="font-mono-spec text-xs font-semibold ">
                {activeFlavour.volume} · {activeFlavour.abv}
              </p>
              <p className="text-xs leading-snug  sm:text-sm">
                {activeFlavour.tagline}
              </p>
            </div>
          </div>

          {/* Editorial Statement + Immediately Interactive Primary Actions */}
          <div data-contrast-surface style={{ backgroundColor: activeFlavour.theme.bg }} className="signature-hero-copy relative z-30 min-w-0 mt-2 py-2 lg:col-start-1 lg:row-start-2 lg:mt-4 lg:self-start">
            <p className="hidden max-w-xl text-base leading-relaxed font-medium lg:block xl:text-lg">
              {activeFlavour.tagline} Three 5% ready-to-drink spirit coolers and one crisp
              zero-alcohol pour crafted for South Africa.
            </p>

            <div className="mt-4 hidden flex-wrap items-center gap-x-4 gap-y-1 font-mono-spec text-xs font-semibold uppercase  lg:flex">
              <span>{activeFlavour.name}</span>
              <span aria-hidden="true">·</span>
              <span>{activeFlavour.volume}</span>
              <span aria-hidden="true">·</span>
              <span>{activeFlavour.abv}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:mt-5 lg:gap-3">
              <a
                href="#flavour-universe"
                className={`group inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wider uppercase sm:flex-none sm:whitespace-nowrap lg:min-h-[50px] lg:px-7 lg:text-sm ${
                  policy.allowFunctionalFeedback
                    ? 'transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]'
                    : ''
                } ${primaryCtaClasses}`}
              >
                Explore Flavours
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                to="/where-to-buy"
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wider uppercase sm:whitespace-nowrap transition-[border-color,transform] active:scale-[0.98] lg:min-h-[50px] lg:px-6 lg:text-sm ${secondaryCtaClasses}`}
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                Where to Buy
              </Link>

              <Link
                to={`/products/${activeFlavour.slug}`}
                className="group hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-bold underline underline-offset-4  lg:inline-flex"
              >
                Open {activeFlavour.shortName}
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Flavour Selector & Responsible Drinking Footer Strip */}
        <div data-contrast-surface style={{ backgroundColor: activeFlavour.theme.bg }} className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-3.5 lg:pt-4">
          <div
            className="hidden flex-wrap items-center gap-2 lg:flex"
            role="group"
            aria-label="Switch hero flavour"
          >
            {PRODUCTS.map((item, idx) => {
              const selected = item.id === activeFlavour.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectFlavour(item.id)}
                  aria-pressed={selected}
                  className={`min-h-[44px] cursor-pointer px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase whitespace-nowrap active:scale-[0.97] ${
                    selected
                      ? usesDarkInk
                        ? 'bg-[#0b0b0d] text-white'
                        : 'bg-[#f7c61f] text-[#0b0b0d]'
                      : usesDarkInk
                        ? 'border border-[#0b0b0d]/20 bg-white text-[#0b0b0d] hover:bg-[#f7f6f2]'
                        : 'bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
                  }`}
                >
                  0{idx + 1} · {item.shortName}
                </button>
              );
            })}
          </div>

          <p className="font-mono-spec text-xs font-semibold uppercase ">
            {activeFlavour.isAlcoholic
              ? 'Enjoy Responsibly · Not For Persons Under 18'
              : '0.0% Non-Alcoholic · High Caffeine Content'}
          </p>

          <Link
            to={`/products/${activeFlavour.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4 lg:hidden"
          >
            Product Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
