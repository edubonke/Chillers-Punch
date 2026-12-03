import { productImageProps } from '../utils/productImages';
import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { FlavourId } from '../data/chillersData';
import {
  getAccessibleForeground,
  getAdjacentFlavours,
  getFlavourBySlug,
} from '../utils/chillersLogic';
import { useFlavourTheme } from '../context/FlavourThemeContext';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE, getFlavourMotionProfile } from '../motion/motionTokens';
import { FlavourEnvironmentBackdrop } from '../components/FlavourEnvironmentBackdrop';
import { EditorialReveal, MotionToggleButton } from '../components/MotionControls';

const DETAIL_LAYOUTS: Record<
  FlavourId,
  {
    canColClass: string;
    copyColClass: string;
    canRotateClass: number;
    headingStyleClass: string;
    servingNote: string;
  }
> = {
  'peach-and-mango': {
    canColClass: 'lg:order-2 lg:col-span-5',
    copyColClass: 'lg:order-1 lg:col-span-7',
    canRotateClass: -3,
    headingStyleClass: 'italic tracking-tight',
    servingNote:
      'Best poured ice cold straight from the 440 ml chilled can or over cubed ice with fresh peach.',
  },
  'ice-citrus-twist': {
    canColClass: 'lg:order-1 lg:col-span-5',
    copyColClass: 'lg:order-2 lg:col-span-7',
    canRotateClass: 3,
    headingStyleClass: 'tracking-wide',
    servingNote:
      'Serve deeply chilled for a crisp citrus finish. Best enjoyed cold straight from the fridge.',
  },
  'mzansi-sunrise': {
    canColClass: 'lg:order-2 lg:col-span-5',
    copyColClass: 'lg:order-1 lg:col-span-7',
    canRotateClass: -2,
    headingStyleClass: 'tracking-tight',
    servingNote:
      'Serve chilled over ice to highlight the orange and grenadine notes at sunset gatherings.',
  },
  'tequila-sunrise-zero': {
    canColClass: 'lg:order-1 lg:col-span-5',
    copyColClass: 'lg:order-2 lg:col-span-7',
    canRotateClass: 0,
    headingStyleClass: 'tracking-normal',
    servingNote:
      'A crisp non-alcoholic (0.0% Alc/Vol) refresher. Serve chilled anytime without alcohol.',
  },
};

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getFlavourBySlug(slug);
  const { selectFlavour } = useFlavourTheme();
  const { policy, isTouchDevice } = useMotionPreference();
  const disableMotion = !policy.allowEntrance;

  useEffect(() => {
    if (product) {
      selectFlavour(product.id);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <section
        aria-labelledby="product-not-found-heading"
        className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-3xl border border-[#0b0b0d]/20 bg-white p-8 sm:p-12">
          <p className="font-mono-spec text-xs font-bold tracking-widest text-[#c8420e] uppercase">
            Product Not Found
          </p>
          <h1
            id="product-not-found-heading"
            tabIndex={-1}
            className="font-display mt-3 text-4xl leading-[0.9] font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-6xl"
          >
            We Could Not Find That Flavour.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2b2b33] sm:text-lg">
            No Chillers Punch product matches{' '}
            <span className="font-mono-spec font-semibold text-[#0b0b0d] [overflow-wrap:anywhere]">
              {slug || 'this address'}
            </span>
            . View our four official flavours in the catalogue or return to the homepage.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#0b0b0d] px-6 py-3 text-sm font-bold text-white uppercase transition-colors hover:bg-[#e8561a] hover:text-[#0b0b0d]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Browse All Products
            </Link>

            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 border border-[#0b0b0d]/30 bg-white px-6 py-3 text-sm font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#f7f6f2]"
            >
              Return Home
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { previous, next } = getAdjacentFlavours(product.id);
  const heroInk = getAccessibleForeground(product.theme.bg);
  const usesDarkInk = heroInk === '#0B0B0D';
  const layout = DETAIL_LAYOUTS[product.id];
  const motionProfile = getFlavourMotionProfile(product.id);

  return (
    <div>
      {/* Full-Bleed Flavour Universe Hero Stage */}
      <section
        data-focus-surface={usesDarkInk ? 'light' : 'dark'}
        data-flavour-world={product.id}
        className="relative overflow-hidden px-4 py-10 sm:px-6 lg:px-8 lg:py-20"
        style={{
          backgroundColor: product.theme.bg,
          color: heroInk,
        }}
      >
        <motion.div
          key={`pdp-bg-${product.id}`}
          initial={disableMotion ? false : { scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: MOTION_DURATIONS.flavour, ease: MOTION_EASE.editorial }}
          className="pointer-events-none absolute inset-0"
        >
          <FlavourEnvironmentBackdrop flavourId={product.id} variant="detail" />
        </motion.div>

        {!disableMotion && (
          <motion.div
            key={`pdp-sweep-${product.id}`}
            aria-hidden="true"
            initial={{ x: '-100%', opacity: 0.28 }}
            animate={{ x: '115%', opacity: 0 }}
            transition={{ duration: 0.48, ease: MOTION_EASE.snappy }}
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3 -skew-x-12"
            style={{ backgroundColor: motionProfile.sweepAccent }}
          />
        )}

        <div className="relative z-10 mx-auto max-w-7xl">
          <div data-contrast-surface style={{ backgroundColor: product.theme.bg }} className="flex flex-wrap items-center justify-between gap-4 border-b border-current/20 px-2 py-3">
            <Link
              to="/products"
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold tracking-wider uppercase underline underline-offset-4 "
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              Back to All Products
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-spec text-xs font-semibold uppercase ">
                {product.category} · {product.volume}
              </span>
              <MotionToggleButton surface={usesDarkInk ? 'light' : 'dark'} />
            </div>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Freestanding Packaging Centrepiece */}
            <div
              data-motion-layer="can"
              className={`flex items-center justify-center py-4 ${layout.canColClass}`}
            >
              <motion.div
                key={`pdp-can-${product.id}`}
                initial={
                  disableMotion
                    ? false
                    : {
                        x: isTouchDevice ? motionProfile.enterX * 0.45 : motionProfile.enterX,
                        y: isTouchDevice ? 12 : 20,
                        rotate: motionProfile.enterRotate,
                        scale: 0.94,
                      }
                }
                animate={{
                  x: 0,
                  y: 0,
                  rotate: layout.canRotateClass,
                  scale: 1,
                }}
                whileHover={
                  disableMotion || isTouchDevice
                    ? undefined
                    : { scale: 1.04, y: -6, rotate: 0 }
                }
                transition={{
                  duration: isTouchDevice ? MOTION_DURATIONS.component : MOTION_DURATIONS.flavour,
                  ease: MOTION_EASE.snappy,
                }}
                className="flex items-center justify-center"
              >
                <img
                  {...productImageProps(product, "(min-width: 640px) 300px, 220px")}
                  alt={product.imageAlt}
                  className="h-[340px] w-auto object-contain drop-shadow-[0_28px_36px_rgba(11,11,13,0.44)] sm:h-[440px]"
                />
              </motion.div>
            </div>

            {/* Expressive Typographic Details */}
            <div data-contrast-surface style={{ backgroundColor: product.theme.bg }} className={`min-w-0 px-2 py-3 sm:px-4 ${layout.copyColClass}`}>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase ${
                    product.isAlcoholic
                      ? usesDarkInk
                        ? 'bg-[#0b0b0d] text-white'
                        : 'bg-white text-[#0b0b0d]'
                      : 'bg-[#0b0b0d] text-white'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {product.alcoholLabel}
                </span>
              </div>

              <motion.h1
                key={`pdp-h1-${product.id}`}
                tabIndex={-1}
                initial={disableMotion ? false : { y: 14 }}
                animate={{ y: 0 }}
                transition={{
                  duration: disableMotion ? 0 : MOTION_DURATIONS.component,
                  ease: MOTION_EASE.snappy,
                }}
                className={`font-display text-4xl leading-[0.88] font-extrabold tracking-tight text-balance uppercase sm:text-7xl ${layout.headingStyleClass}`}
              >
                {product.name}
              </motion.h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium sm:text-xl">
                {product.description}
              </p>

              {/* Consistent Specification Strip */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-current/25 py-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Can Volume
                  </dt>
                  <dd className="font-mono-spec mt-1 text-2xl font-bold">{product.volume}</dd>
                </div>
                <div>
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Alcohol Content
                  </dt>
                  <dd className="font-mono-spec mt-1 text-2xl font-bold">{product.abv}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono-spec text-xs font-semibold uppercase ">
                    Flavour Notes
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">
                    {product.tastingNotes.join(' · ')}
                  </dd>
                </div>
              </dl>

              {product.caffeineNotice && (
                <div className="mt-5 inline-flex items-start gap-2.5 border border-[#0b0b0d]/25 bg-white px-4 py-3 text-sm font-semibold text-[#0b0b0d]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#d92038]" aria-hidden="true" />
                  <span>{product.caffeineNotice}</span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/where-to-buy"
                  className={`inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm font-bold uppercase sm:whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
                    usesDarkInk
                      ? 'bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
                      : 'bg-[#f7c61f] text-[#0b0b0d] hover:bg-white'
                  }`}
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Where to Find This Flavour
                </Link>

                <Link
                  to="/responsible-drinking"
                  className={`inline-flex min-h-[48px] items-center px-5 py-3 text-sm font-bold uppercase sm:whitespace-nowrap transition-colors active:scale-[0.98] ${
                    usesDarkInk
                      ? 'border border-[#0b0b0d]/35 bg-white text-[#0b0b0d] hover:bg-[#0b0b0d] hover:text-white'
                      : 'border border-white/45 bg-[#0b0b0d] text-white hover:bg-[#1e1e24]'
                  }`}
                >
                  Responsible Drinking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Tasting & Consumer Guidance Band */}
      <section className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <EditorialReveal className="border-t border-[#0b0b0d]/20 pt-6">
            <p className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
              Serving &amp; Flavour Profile
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0b0b0d] uppercase">
              How To Enjoy It
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2b2b33] sm:text-base">
              {layout.servingNote} Every 440 ml can features the signature Chillers Punch artwork
              and rim mark.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="border-t border-[#0b0b0d]/20 pt-6">
            <p className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
              Consumer Advisory
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0b0b0d] uppercase">
              {product.isAlcoholic ? 'Strictly 18+ Spirit Cooler' : 'Zero-Alcohol Refreshment'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2b2b33] sm:text-base">
              {product.isAlcoholic
                ? `Contains ${product.abv} alcohol by volume in a ${product.volume} can. Enjoy responsibly and never drink and drive. Not for sale to persons under the age of 18.`
                : `Formulated at ${product.abv} in a ${product.volume} can. ${product.caffeineNotice || ''} Refer to on-can labelling for full consumer details.`}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Previous & Next Flavour Editorial Navigation */}
      <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
          <Link
            to={`/products/${previous.slug}`}
            className="group flex items-center justify-between gap-4 border border-[#0b0b0d]/15 bg-[#f7f6f2] p-5 transition-colors hover:bg-[#fff6ed] active:scale-[0.99] sm:p-6"
          >
            <div className="min-w-0">
              <span className="font-mono-spec block text-xs font-semibold text-[#4b4b53] uppercase">
                Previous Flavour
              </span>
              <span className="font-display mt-1 block text-xl font-extrabold text-[#0b0b0d] uppercase group-hover:underline sm:text-2xl">
                ← {previous.name}
              </span>
            </div>
            <img
              {...productImageProps(previous, "50px")}
              alt=""
              aria-hidden="true"
              className="h-14 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 sm:h-16"
            />
          </Link>

          <Link
            to={`/products/${next.slug}`}
            className="group flex items-center justify-between gap-4 border border-[#0b0b0d]/15 bg-[#f7f6f2] p-5 text-right transition-colors hover:bg-[#fff6ed] active:scale-[0.99] sm:p-6"
          >
            <img
              {...productImageProps(next, "50px")}
              alt=""
              aria-hidden="true"
              className="h-14 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3 sm:h-16"
            />
            <div className="min-w-0">
              <span className="font-mono-spec block text-xs font-semibold text-[#4b4b53] uppercase">
                Next Flavour
              </span>
              <span className="font-display mt-1 flex items-center justify-end gap-2 text-xl font-extrabold text-[#0b0b0d] uppercase group-hover:underline sm:text-2xl">
                {next.name}
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};
