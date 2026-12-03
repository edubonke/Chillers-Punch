import { productImageProps } from '../utils/productImages';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { FlavourId, PRODUCTS } from '../data/chillersData';
import { useFlavourTheme } from '../context/FlavourThemeContext';
import { useInViewport } from '../hooks/useInViewport';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { getAccessibleForeground } from '../utils/chillersLogic';
import { MOTION_DURATIONS, MOTION_EASE, getFlavourMotionProfile } from '../motion/motionTokens';
import { FlavourEnvironmentBackdrop } from './FlavourEnvironmentBackdrop';
import { MotionToggleButton } from './MotionControls';

const FLAVOUR_STAGE_MODES: Record<
  FlavourId,
  {
    worldLabel: string;
    canPositionClass: string;
    textPositionClass: string;
    headlineClass: string;
  }
> = {
  'peach-and-mango': {
    worldLabel: 'Tropical Sunburst Blend',
    canPositionClass: 'lg:order-1 lg:col-span-5',
    textPositionClass: 'lg:order-2 lg:col-span-7',
    headlineClass: 'italic tracking-tight',
  },
  'ice-citrus-twist': {
    worldLabel: 'Arctic Frost & Citrus Lift',
    canPositionClass: 'lg:order-2 lg:col-span-5',
    textPositionClass: 'lg:order-1 lg:col-span-7',
    headlineClass: 'tracking-wide',
  },
  'mzansi-sunrise': {
    worldLabel: 'Sunset Horizon & Botanicals',
    canPositionClass: 'lg:order-1 lg:col-span-5',
    textPositionClass: 'lg:order-2 lg:col-span-7',
    headlineClass: 'tracking-tight',
  },
  'tequila-sunrise-zero': {
    worldLabel: 'Zero Alcohol Refreshment',
    canPositionClass: 'lg:order-2 lg:col-span-5',
    textPositionClass: 'lg:order-1 lg:col-span-7',
    headlineClass: 'tracking-normal',
  },
};

export const FlavourExplorer: React.FC = () => {
  const { activeFlavour, selectFlavour, nextFlavour, prevFlavour } = useFlavourTheme();
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>();
  const { getPolicyForViewport, isTouchDevice } = useMotionPreference();
  const policy = getPolicyForViewport(inView);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const stageInk = getAccessibleForeground(activeFlavour.theme.bg);
  const usesDarkInk = stageInk === '#0B0B0D';
  const stageConfig = FLAVOUR_STAGE_MODES[activeFlavour.id];
  const motionProfile = getFlavourMotionProfile(activeFlavour.id);
  const disableTransition = !policy.allowEntrance;

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = Math.max(
      0,
      PRODUCTS.findIndex((item) => item.id === activeFlavour.id)
    );
    let targetIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      targetIndex = (currentIndex + 1) % PRODUCTS.length;
    } else if (event.key === 'ArrowLeft') {
      targetIndex = (currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = PRODUCTS.length - 1;
    }

    if (targetIndex === null) return;

    event.preventDefault();
    const targetProduct = PRODUCTS[targetIndex];
    selectFlavour(targetProduct.id);
    tabRefs.current[targetIndex]?.focus();
  };

  return (
    <section
      id="flavour-universe"
      ref={sectionRef}
      aria-labelledby="flavour-explorer-heading"
      className={`relative overflow-hidden bg-[#f7f6f2] ${inView ? '' : 'is-offscreen'}`}
    >
      {/* Clean Editorial Range Control Bar + Accessible Motion Toggle */}
      <div className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <p className="font-mono-spec text-xs font-semibold tracking-wider text-[#4b4b53] uppercase">
              The Flavour Range · 440 ml
            </p>
            <h2
              id="flavour-explorer-heading"
              className="font-display mt-1 text-4xl leading-none font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-5xl"
            >
              Explore Every Flavour
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Select Chillers Punch flavour"
              onKeyDown={handleTabKeyDown}
              className="flex flex-wrap gap-1.5"
            >
              {PRODUCTS.map((product, index) => {
                const isSelected = product.id === activeFlavour.id;
                return (
                  <button
                    key={product.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`flavour-tab-${product.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls="flavour-stage-panel"
                    onClick={() => selectFlavour(product.id)}
                    className={`min-h-[44px] cursor-pointer px-3.5 py-2 text-xs font-bold tracking-wide uppercase active:scale-[0.98] sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                      isSelected
                        ? 'bg-[#0b0b0d] text-white'
                        : 'border border-[#0b0b0d]/20 bg-white text-[#0b0b0d] hover:border-[#0b0b0d]'
                    }`}
                  >
                    {product.shortName}
                    {!product.isAlcoholic ? ' (0.0%)' : ''}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevFlavour}
                aria-label="Previous flavour"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#0b0b0d]/25 bg-white text-[#0b0b0d] transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.96]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextFlavour}
                aria-label="Next flavour"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#0b0b0d]/25 bg-white text-[#0b0b0d] transition-colors hover:bg-[#0b0b0d] hover:text-white active:scale-[0.96]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <MotionToggleButton surface="light" />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Flavour World Stage — zero opacity-0 intermediate states */}
      <div
        id="flavour-stage-panel"
        role="tabpanel"
        aria-labelledby={`flavour-tab-${activeFlavour.id}`}
        tabIndex={0}
        data-focus-surface={usesDarkInk ? 'light' : 'dark'}
        data-flavour-world={activeFlavour.id}
        data-kinetic-mode={motionProfile.kineticMode}
        className="relative overflow-hidden flavour-transition"
        style={{
          backgroundColor: activeFlavour.theme.bg,
          color: stageInk,
        }}
      >
        {/* Keyed backdrop environment transitions crisply without hiding content */}
        <motion.div
          key={`backdrop-${activeFlavour.id}`}
          initial={disableTransition ? false : { scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: MOTION_DURATIONS.flavour, ease: MOTION_EASE.editorial }}
          className="pointer-events-none absolute inset-0"
        >
          <FlavourEnvironmentBackdrop flavourId={activeFlavour.id} variant="explorer" />
        </motion.div>

        {/* Decorative Flavour Accent Sweep (strictly behind z-10 text and controls) */}
        {!disableTransition && (
          <motion.div
            key={`sweep-${activeFlavour.id}`}
            aria-hidden="true"
            initial={{ x: '-100%', opacity: 0.28 }}
            animate={{ x: '115%', opacity: 0 }}
            transition={{ duration: 0.48, ease: MOTION_EASE.snappy }}
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3 -skew-x-12"
            style={{ backgroundColor: motionProfile.sweepAccent }}
          />
        )}

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sculptural Freestanding Product Presentation (Always visible, glides rapidly into rest) */}
            <div
              data-motion-layer="can"
              className={`flex items-center justify-center py-4 ${stageConfig.canPositionClass}`}
            >
              <motion.div
                key={`can-${activeFlavour.id}`}
                initial={
                  disableTransition
                    ? false
                    : {
                        x: isTouchDevice ? motionProfile.enterX * 0.45 : motionProfile.enterX,
                        y: isTouchDevice ? motionProfile.enterY * 0.5 : motionProfile.enterY,
                        rotate: motionProfile.enterRotate,
                        scale: 0.94,
                      }
                }
                animate={{
                  x: 0,
                  y: 0,
                  rotate: motionProfile.restRotate,
                  scale: 1,
                }}
                transition={{
                  duration: isTouchDevice ? MOTION_DURATIONS.component : MOTION_DURATIONS.flavour,
                  ease: MOTION_EASE.snappy,
                }}
                whileHover={
                  disableTransition || isTouchDevice
                    ? undefined
                    : { scale: 1.03, y: -6, rotate: motionProfile.restRotate * 0.5 }
                }
                className="flex items-center justify-center"
              >
                <img
                  {...productImageProps(activeFlavour, "(min-width: 640px) 300px, 220px")}
                  alt={activeFlavour.imageAlt}
                  className="h-[340px] w-auto object-contain drop-shadow-[0_26px_34px_rgba(11,11,13,0.44)] sm:h-[430px]"
                />
              </motion.div>
            </div>

            {/* Expressive Editorial Column (Instant legible ink & immediate DOM state) */}
            <div data-contrast-surface style={{ backgroundColor: activeFlavour.theme.bg }} className={`min-w-0 px-2 py-3 sm:px-4 ${stageConfig.textPositionClass}`}>
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase ${
                    activeFlavour.isAlcoholic
                      ? usesDarkInk
                        ? 'bg-[#0b0b0d] text-white'
                        : 'bg-white text-[#0b0b0d]'
                      : 'bg-[#0b0b0d] text-white'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeFlavour.alcoholLabel}
                </span>
                <span className="font-mono-spec text-xs font-semibold uppercase ">
                  {stageConfig.worldLabel}
                </span>
              </div>

              <motion.h3
                key={`heading-${activeFlavour.id}`}
                data-motion-layer="typography"
                initial={disableTransition ? false : { y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: MOTION_DURATIONS.component, ease: MOTION_EASE.snappy }}
                className={`font-display text-5xl leading-[0.92] font-extrabold uppercase sm:text-6xl lg:text-7xl ${stageConfig.headlineClass}`}
              >
                {activeFlavour.name}
              </motion.h3>

              <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium sm:text-lg">
                {activeFlavour.description}
              </p>

              {activeFlavour.caffeineNotice && (
                <p className="mt-4 inline-flex items-center gap-2 border border-[#0b0b0d]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b0b0d]">
                  <Info className="h-4 w-4 shrink-0 text-[#d92038]" aria-hidden="true" />
                  {activeFlavour.caffeineNotice}
                </p>
              )}

              {/* Consistent Specification Ledger */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-current/25 py-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Can Volume
                  </dt>
                  <dd className="font-mono-spec mt-1 text-2xl font-bold">
                    {activeFlavour.volume}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Alcohol Content
                  </dt>
                  <dd className="font-mono-spec mt-1 text-2xl font-bold">
                    {activeFlavour.abv}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Tasting Notes
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">
                    {activeFlavour.tastingNotes.join(' · ')}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/products/${activeFlavour.slug}`}
                  className={`group inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase sm:whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
                    usesDarkInk
                      ? 'bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
                      : 'bg-[#f7c61f] text-[#0b0b0d] hover:bg-white'
                  }`}
                >
                  Explore {activeFlavour.shortName}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/where-to-buy"
                  className={`inline-flex min-h-[48px] items-center px-5 py-3 text-sm font-bold tracking-wider uppercase sm:whitespace-nowrap transition-[border-color,transform] active:scale-[0.98] ${
                    usesDarkInk
                      ? 'border border-[#0b0b0d]/35 bg-white text-[#0b0b0d] hover:bg-[#0b0b0d] hover:text-white'
                      : 'border border-white/45 bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
                  }`}
                >
                  Find Stockists
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
